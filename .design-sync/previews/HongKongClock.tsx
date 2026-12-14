import { HongKongClock } from "ryanmac2";

// Two real placements: the push-menu footer row (dark) and under the contact
// form (on the mint panel).
export const MenuFooter = () => (
  <div className="bg-night text-white px-8 py-6 flex items-center justify-between gap-8">
    <HongKongClock className="text-muted text-sm" />
    <div className="flex gap-6 text-sm text-muted">
      <a className="hover:opacity-60 transition-opacity" href="#">+852 6193 9992</a>
      <a className="hover:opacity-60 transition-opacity" href="#">ryan@ryanmac.com</a>
    </div>
  </div>
);

export const OnGreenPanel = () => (
  <div className="bg-green px-8 py-6 flex justify-center">
    <HongKongClock className="text-black/40 text-xs tracking-wide" />
  </div>
);
