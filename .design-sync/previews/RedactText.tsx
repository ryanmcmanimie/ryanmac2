import { useEffect, useRef, type ReactNode } from "react";
import { RedactText } from "ryanmac2";

// Preview-only: the capture harness freezes Date.now, which stalls GSAP's
// ticker mid-reveal (text hidden). When the clock is frozen, jump to the
// component's own end state (lines visible, blocks wiped out). With a live
// clock - Claude Design - this is a no-op and the real reveal plays.
function SettleIfClockFrozen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t0 = Date.now();
    const id = setTimeout(() => {
      if (Date.now() !== t0 || !ref.current) return;
      ref.current.querySelectorAll<HTMLElement>(".block-line").forEach((l) => (l.style.opacity = "1"));
      ref.current.querySelectorAll<HTMLElement>(".block-revealer").forEach((b) => (b.style.transform = "scaleX(0)"));
    }, 300);
    return () => clearTimeout(id);
  }, []);
  return <div ref={ref}>{children}</div>;
}

// Previews play on mount (animateOnScroll={false}); on the site the reveal
// fires once when the block scrolls into view.
export const StatementOnPaper = () => (
  <section className="bg-paper text-coal px-8 py-16 flex justify-center">
    <div className="w-3/4 text-6xl max-md:text-3xl font-light leading-none tracking-tight text-center">
      <SettleIfClockFrozen>
        <RedactText animateOnScroll={false} blockColor="#fe0100">
          <p>Design and code from the same desk, shipped from Hong Kong to everywhere.</p>
        </RedactText>
      </SettleIfClockFrozen>
    </div>
  </section>
);

export const SerifHeadlineOnDark = () => (
  <section className="bg-ink text-white px-8 py-16">
    <SettleIfClockFrozen>
      <RedactText animateOnScroll={false} blockColor="#86DEAD">
        <h2 className="font-serif text-7xl leading-none tracking-tight">From brief to better.</h2>
      </RedactText>
    </SettleIfClockFrozen>
  </section>
);

export const DefaultBlackBlock = () => (
  <section className="bg-white text-coal px-8 py-12 max-w-2xl">
    <SettleIfClockFrozen>
      <RedactText animateOnScroll={false}>
        <p className="text-xl leading-relaxed">
          Websites, brand systems and interactive work for studios and founders who care about the details.
        </p>
      </RedactText>
    </SettleIfClockFrozen>
  </section>
);
