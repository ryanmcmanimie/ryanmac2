---
category: Motion
---
# LogoMarquee

A translucent client-logo strip.
- **Look:** `bg-black/20 backdrop-blur-sm` with a slanted right edge, `clip-path: polygon(0 0, 90% 0, 100% 100%, 0 100%)`.
- **Logos:** 60% opacity, rising to 100% and scaling up on hover, separated by faint vertical gradient hairlines.
- **Motion:** ping-pongs slowly, forward then back, taking 47s on desktop and 70s on mobile.
- **Placement:** on the site it sits at the bottom-left of the hero, over imagery.

- It reads logos from `LogosProvider`. Wrap it, or it renders nothing.
- Use white or monochrome logos. The strip sits on dark imagery.

```tsx
<LogosProvider logos={{ data: { logos: [{ logo: { url: "https://…/logo.svg", alt: "Acme", dimensions: { width: 120, height: 40 } } }] } }}>
  <div className="w-3/4"><LogoMarquee height={75} /></div>
</LogosProvider>
```
