import { AngledDivider, Footer } from "ryanmac2";

// The divider is absolutely positioned at the bottom of a `relative` section
// and slopes that section into the black footer below it.
export const IntoFooter = () => (
  <div>
    <section className="relative bg-paper text-coal px-8 pt-16 pb-40">
      <h2 className="text-5xl font-serif font-semibold tracking-tight">From brief to better</h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-black/50">
        Strategy, design and build under one roof, so the idea that got signed off is the one that ships.
      </p>
      <AngledDivider />
    </section>
    <Footer />
  </div>
);
