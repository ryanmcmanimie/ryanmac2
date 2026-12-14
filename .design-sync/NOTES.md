# design-sync notes

## Setup
- **Shape:** `package`, with no Storybook. This is a Next.js site, not a published library, so there's no `dist/`. `.design-sync/entry.ts` is the hand-written entry. It exports only the portable core, passed via `cfg.entry`.
- **First-sync scope** (user choice, 2026-09-24): portable core only. The 8 components plus `LogosProvider`. Deferred to a later sync: PushMenu, PortfolioList, SplitCards and GlassHero (scroll-pinned, or Three.js / Mux dependent).
- **Target project:** RyanMac (`5dfe24c9-…`), https://claude.ai/design/p/5dfe24c9-4579-4dd6-a735-eb9fe2589e3b
- **Build order:** `node .design-sync/build-css.mjs` (= `cfg.buildCmd`), then `package-build.mjs` / `resync.mjs`.
  - `build-css.mjs` compiles `.design-sync/tailwind.css` with the repo's Tailwind v4 into `.design-sync/.cache/ds.css` (`cfg.cssEntry`).
  - `tailwind.css` does three things: imports `src/app/globals.css`, defines the font-family vars that next/font normally injects, and adds `@theme` palette aliases (ink/coal/night/dim/muted/paper/signal/brick, ease-hop/ease-spring) plus a broad `@source inline()` safelist for the design agent.
  - **Rebuild CSS after adding or editing previews.** It scans `.design-sync/previews`, and arbitrary classes used only in previews won't exist otherwise.
- **Node modules:** `--node-modules ./node_modules` (repo root). Playwright is pinned to 1.62.0 in `.ds-sync/` to match the cached chromium-1234.

## Next.js shims
- `next/image` is mapped via `.design-sync/tsconfig.json` paths to `.design-sync/shims/next-image.tsx`, which renders a plain `<img>`. `/ryanmacv2.svg` and `/ryanmacv1.svg` are inlined as data URLs.
  - Other site-root assets (e.g. `/bg-noise.webp` in LogoMarquee) will 404 in Claude Design. That's cosmetic: the noise overlay sits at 6% opacity.
- **Converter bug:** the `tsconfig-paths` plugin resolves an alias to a directory before trying `/index.ts`. Directory imports (`@/providers`, `@/components/HongKongClock`) are pinned explicitly in `.design-sync/tsconfig.json`. Add a pin whenever a new component imports an `@/` directory.
- **Fonts:**
  - The Helvetica Neue LT Pro Ex/Cn `.otf` files are declared in `.design-sync/fonts.css` (`cfg.extraFonts`) and uploaded with the user's OK (commercial license; the site already serves them).
  - Instrument Sans and Serif load from Google Fonts (`@import` in ds.css; `cfg.runtimeFontPrefixes: ["Instrument"]`).

## Groups
- Groups come from `.design-sync/docs/<Name>.md` frontmatter `category`. That only applies when the src-derived group is `general`.
- `ContactForm`, `TestimonialSlider` and `AngledDivider` stay in `contactsection` (their src folder), since the converter doesn't let doc categories override it.

## Preview gotchas
- **The capture harness freezes `Date.now`** (Playwright `clock.setFixedTime`), and GSAP's ticker stalls, so GSAP-animated states never advance in screenshots.
  - `previews/RedactText.tsx` wraps each story in `SettleIfClockFrozen`, which applies the component's end state only when the clock is frozen. It's a no-op live.
  - `TestimonialSlider`'s desktop strip (≥1024px, GSAP active-card state) can't be settled that way (GSAP isn't on `window`). Its card uses a phone-width viewport (`overrides.TestimonialSlider.viewport = 420x820`) to show the scroll-snap layout. The desktop strip is unverified by screenshot, but works live.
- `AnimatedHamburgerButton` uses `<style jsx>`. Without the styled-jsx transform it renders a global `<style jsx>` tag. It works, but React warns about the non-boolean `jsx` attribute.

## Known render warns
- `[TOKENS_MISSING]` for `--mobile-marquee`, `--gray-*`, `--black`, `--transparent`… These come from `src/components/ui/aurora-background.tsx` (unused) and the marquee's runtime-set vars, both scanned by `@source "../src/components"`. Harmless.

## Re-sync risks
- `ds.css` is regenerated from `src/`. New components or classes on the site change it, so re-run `build-css.mjs` before every sync.
- `previews/TestimonialSlider.tsx` inlines a copy of `testimonialData.ts`, so it goes stale if the site data changes (cosmetic).
- `previews/RedactText.tsx`'s `SettleIfClockFrozen` depends on RedactText's internal class names (`.block-line`, `.block-revealer`). Renaming them breaks the preview capture, but not the component.
- `cfg.dtsPropsFor` holds hand-written props for all 9 components, because auto-extraction yields empty stubs with no `.d.ts` tree. Update it when a component's props change.
- `entry.ts` import paths and the `componentSrcMap` pins must follow any file moves in `src/components`.
- The ContactForm copy is still lorem ipsum on the site, and ships that way.
