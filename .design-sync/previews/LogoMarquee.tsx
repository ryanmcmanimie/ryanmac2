import { LogoMarquee, LogosProvider } from "ryanmac2";

// White wordmark SVGs stand in for the Prismic "logos" document.
const wordmark = (text: string, w: number) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40" viewBox="0 0 ${w} 40"><text x="0" y="28" fill="white" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="-0.5">${text}</text></svg>`,
  );

const names: [string, number][] = [
  ["NEXUS", 100], ["Altitude", 110], ["prism", 90], ["HORIZON", 130], ["lumina", 100], ["Vertex", 100],
];
const logos = {
  data: { logos: names.map(([n, w]) => ({ logo: { url: wordmark(n, w), alt: n, dimensions: { width: w, height: 40 } } })) },
};

// Hero placement: bottom-left over the dark glass hero, 3/4 width, 75px tall.
export const HeroStrip = () => (
  <LogosProvider logos={logos}>
    <div className="relative h-[260px] bg-linear-to-br from-dim via-coal to-black overflow-hidden">
      <div className="absolute bottom-0 left-0 w-3/4">
        <LogoMarquee height={75} />
      </div>
    </div>
  </LogosProvider>
);
