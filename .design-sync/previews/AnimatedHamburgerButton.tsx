import { useState } from "react";
import { AnimatedHamburgerButton } from "ryanmac2";

// On the site the button sits in the fixed nav, white on the dark canvas,
// beside an uppercase "Menu" label (hover swaps it to "Do It").
export const Closed = () => (
  <div className="bg-ink text-white p-8 flex items-center gap-4">
    <AnimatedHamburgerButton isOpen={false} />
    <span className="text-sm tracking-wider font-bold uppercase">Menu</span>
  </div>
);

export const Open = () => (
  <div className="bg-night text-white p-8 flex items-center gap-4">
    <AnimatedHamburgerButton isOpen />
    <span className="text-sm tracking-wider font-bold uppercase">Close</span>
  </div>
);

export const OnLightSection = () => (
  <div className="bg-paper text-coal p-8 flex items-center gap-4">
    <AnimatedHamburgerButton isOpen={false} />
    <span className="text-sm tracking-wider font-bold uppercase">Menu</span>
  </div>
);

export const Interactive = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-ink text-white p-8 flex items-center gap-4">
      <AnimatedHamburgerButton isOpen={open} onClick={() => setOpen((o) => !o)} />
      <span className="text-sm tracking-wider font-bold uppercase">{open ? "Close" : "Menu"}</span>
    </div>
  );
};
