# RyanMac design system: how to build with it

This is the portfolio system of Ryan Mac, a designer and developer in Hong Kong. The look is mostly dark and editorial:
- big serif display type, full-bleed sections
- one mint accent (`#86DEAD`)
- slow "hop"-eased motion and a few slanted edges

## Setup
- No global provider is needed. Components render styled as long as `styles.css` is loaded.
- `LogoMarquee` is the one exception: it must sit inside `<LogosProvider logos={…}>`. Without it, the marquee renders nothing.
- `RedactText`, `TestimonialSlider` and `LogoMarquee` animate with GSAP and CSS, which ship inside the bundle.
- `RedactText` plays when it scrolls into view. Pass `animateOnScroll={false}` for content that's visible on load.

## Styling: Tailwind v4 utility classes
Style your own layout with Tailwind classes. Only classes compiled into `_ds_bundle.css` exist, so stick to these families:

| Purpose | Classes |
|---|---|
| Surfaces | `bg-ink` (#171717, default dark canvas) · `bg-coal` (#141414) · `bg-night` (#0f0f0f) · `bg-black` (footer / contact) · `bg-paper` (#f5f5f5, light sections) · `bg-green` (accent panel only) |
| Text | `text-white`, `text-white/70` (body on dark), `text-white/90` · `text-coal` (on paper), `text-black/50`, `text-black/40` · `text-muted` (#5f5f5f meta) · `text-dim` (#4a4a4a inactive) · `text-green` (links on dark) |
| Accents | `text-signal` / `bg-signal` (#fe0100) · `bg-brick` (#ce2017), used sparingly |
| Type | `font-serif` (Instrument Serif: every headline, number, menu link) · default body is Instrument Sans · `font-sans` (Helvetica Neue Extended) · `font-condensed` (Helvetica Condensed, italic subtitles) |
| Display sizes | `text-8xl`/`text-7xl`/`text-6xl` + `leading-none tracking-tight` for heroes; `text-5xl font-serif font-semibold tracking-tight` for section titles |
| Labels | `text-sm font-bold uppercase tracking-wider`; hints `text-xs uppercase tracking-[0.2em]` |
| Spacing | full-bleed sections with `p-5 sm:p-8` edge padding (mobile content `px-6`); no centered max-width container except long-form text (`max-w-2xl`) |
| Shape | small radii: `rounded-sm` (inputs, buttons), `rounded-md`, `rounded-lg`; `rounded-full` for icon buttons |
| Motion | `transition-colors duration-300`, `hover:opacity-60`, `hover:scale-105`, `ease-hop` (cubic-bezier(.87,0,.13,1)) |

## Rules
- Make serif the voice: never set headlines in sans.
- Keep green to links, the contact panel and small highlights, never large backgrounds.
- Alternate dark (`bg-ink`) and light (`bg-paper`) sections. End the page with `<AngledDivider />` inside a `relative` section, then `<Footer />`.
- Use zero-padded indices ("01/05", "( 01 )"), serif slashes as separators, lowercase utility links, and write "Ai", never "AI".
- Primary button: `bg-black text-white rounded-sm py-3 px-6 text-sm font-medium hover:bg-black/80`.

## Where the truth lives
- `styles.css` imports `_ds_bundle.css`, the compiled Tailwind with every class and token listed above. Read it before inventing a class.
- Each component's `.prompt.md` gives its placement and props, with a snippet.

## Example
```tsx
<main className="bg-ink text-white">
  <section className="p-5 sm:p-8 py-24">
    <p className="text-sm font-bold uppercase tracking-wider text-muted">( 01 )</p>
    <h1 className="font-serif text-8xl leading-none tracking-tight mt-4">Designed with intent.</h1>
  </section>
  <section className="relative bg-paper text-coal p-5 sm:p-8 pb-40 flex justify-center">
    <div className="w-3/4 text-6xl font-light leading-none tracking-tight text-center">
      <RedactText blockColor="#fe0100"><p>From brief to better.</p></RedactText>
    </div>
    <AngledDivider />
  </section>
  <Footer />
</main>
```
