import { draftMode } from "next/headers";
import { getToolbarSrc } from "@prismicio/client";
import PrismicPreviewGateClient from "./PrismicPreviewGateClient";

/**
 * A drop-in for `@prismicio/next`'s `<PrismicPreview>` that only loads the
 * Prismic Toolbar when a preview is actually in play.
 *
 * The stock component injects `prismic.js` (16KB, `Cache-Control: none`) on
 * every page for every visitor, and the toolbar then mounts an iframe from
 * `<repo>.prismic.io` that sets a batch of third-party cookies — which is what
 * Lighthouse's "uses third-party cookies" audit was flagging on the live site.
 * The toolbar does nothing for a visitor who isn't previewing.
 *
 * Previews don't depend on it being present up front: `redirectToPreviewURL`
 * sets the `io.prismic.preview` cookie and enables draft mode itself, and
 * `enableAutoPreviews` reads that cookie server-side. The toolbar is only
 * needed once a session exists — for its UI, the `prismicPreviewUpdate` /
 * `prismicPreviewEnd` events, and refreshing the cookie — so it's loaded only
 * when draft mode is on. A preview cookie outliving the draft cookie is
 * handled the way the stock component handles it: the client half re-hits
 * `/api/preview` and refreshes, which turns draft mode (and the toolbar) on.
 *
 * `draftMode()` is already read by the stock component in this same spot, so
 * this doesn't change the layout's rendering mode.
 */
export default async function PrismicPreviewGate({
  repositoryName,
}: {
  repositoryName: string;
}) {
  const isDraftMode = (await draftMode()).isEnabled;
  return (
    <PrismicPreviewGateClient
      repositoryName={repositoryName}
      isDraftMode={isDraftMode}
      toolbarSrc={getToolbarSrc(repositoryName)}
    />
  );
}
