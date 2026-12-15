"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { cookie } from "@prismicio/client";

/**
 * Client half of `PrismicPreviewGate` — the event plumbing of
 * `@prismicio/next`'s internal `PrismicPreviewClient` (not exported from the
 * package), plus the gate on the toolbar script itself.
 */
export default function PrismicPreviewGateClient({
  repositoryName,
  isDraftMode,
  toolbarSrc,
  updatePreviewURL = "/api/preview",
  exitPreviewURL = "/api/exit-preview",
}: {
  repositoryName: string;
  isDraftMode: boolean;
  toolbarSrc: string;
  updatePreviewURL?: string;
  exitPreviewURL?: string;
}) {
  const { refresh } = useRouter();

  useEffect(() => {
    const controller = new AbortController();
    window.addEventListener("prismicPreviewUpdate", onUpdate, {
      signal: controller.signal,
    });
    window.addEventListener("prismicPreviewEnd", onEnd, {
      signal: controller.signal,
    });

    const previewCookie = getPrismicPreviewCookie(window.document.cookie);
    const cookieRepo = previewCookie
      ? (decodeURIComponent(previewCookie).match(/"([^"]+)\.prismic\.io"/) ||
          [])[1]
      : undefined;
    const hasPreviewCookie = cookieRepo === repositoryName;

    // A live preview cookie without draft mode (e.g. the draft cookie lapsed)
    // — re-enter draft mode, exactly as the stock component does. The
    // `refresh()` re-renders the layout with draft mode on, which is what
    // brings the toolbar in for this case; no client-side state needed.
    if (hasPreviewCookie && !isDraftMode) {
      globalThis
        .fetch(updatePreviewURL, {
          redirect: "manual",
          signal: controller.signal,
        })
        .then((res) => {
          if (res.type !== "opaqueredirect") {
            console.error(
              `[<PrismicPreviewGate>] Failed to start the preview using "${updatePreviewURL}". Does it exist?`,
            );
            return;
          }
          refresh();
        })
        .catch(() => {});
    }

    function onUpdate(event: Event) {
      event.preventDefault();
      refresh();
    }

    function onEnd(event: Event) {
      event.preventDefault();
      globalThis
        .fetch(exitPreviewURL, { signal: controller.signal })
        .then((res) => {
          if (!res.ok) {
            console.error(
              `[<PrismicPreviewGate>] Failed to exit Preview Mode using the "${exitPreviewURL}" API endpoint. Does it exist?`,
            );
            return;
          }
          refresh();
        })
        .catch(() => {});
    }

    return () => controller.abort();
  }, [repositoryName, isDraftMode, updatePreviewURL, exitPreviewURL, refresh]);

  // Draft mode is per-request, so during a preview every render has it on and
  // the script tag is in the SSR HTML; outside one, nothing ships.
  if (!isDraftMode) return null;
  return <Script src={toolbarSrc} strategy="lazyOnload" />;
}

/** Value of the `io.prismic.preview` cookie, if set. */
function getPrismicPreviewCookie(cookieJar: string): string | undefined {
  const readValue = (value: string) => value.replace(/%3B/g, ";");
  let value: string | undefined;
  for (const entry of cookieJar.split("; ")) {
    const parts = entry.split("=");
    if (readValue(parts[0]).replace(/%3D/g, "=") === cookie.preview) {
      value = readValue(parts.slice(1).join("="));
    }
  }
  return value;
}
