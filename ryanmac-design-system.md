# RyanMac Design System

The design system behind ryanmac.com, a personal portfolio for a Hong Kong–based designer and developer. It is taken from the production codebase (Next.js, Tailwind v4, GSAP, Lenis, Three.js).

**The feel in one line:** mostly dark and editorial, with big serif display type, full-bleed layouts, slow cinematic motion, a single mint-green accent, and a few sharp angled edges. It is quietly confident, with playful microcopy.

---

## 1. Principles

1. **Dark by default, light for breathing room.** Most sections are near-black. Light sections (`#F5F5F5`) break up the rhythm, and the nav inverts to black over them.
2. **Serif is the voice.** Instrument Serif carries every headline, number and menu link. Sans faces only support it.
3. **One accent.** Mint green `#86DEAD` is the only brand color. Use it sparingly, for links, the contact panel and the cursor.
4. **Full bleed, no container.** Content runs edge to edge with generous edge padding. Nothing is centered in a max-width box, except long-form blog text.
5. **Motion is deliberate and slow.** Easing is sharp in and out (the "hop" curve). Reveals take about 1–2s. Scroll-pinned sections tell a story as you scroll.
6. **Angles and texture.** The system uses slanted edges, a fine noise grain over surfaces, and fluted-glass refraction. There are few shadows and only small corner radii.
7. **Focus by dimming.** When an item is active, everything else is dimmed, turned grayscale or blurred.

---

## 2. Color

### Core tokens

| Token | Hex | Use |
|---|---|---|
| `ink-900` | `#000000` | Footer, contact header block, angled divider |
| `ink-850` | `#0F0F0F` | Full-screen menu overlay |
| `ink-800` | `#141414` | Portfolio section background; dark text on light sections |
| `ink-750` | `#171717` | Main page canvas (default dark surface) |
| `grey-600` | `#4A4A4A` | Inactive list items on dark |
| `grey-500` | `#5F5F5F` | Muted/meta text (tags, clock, subtitles) |
| `grey-300` | `#B2B2B2` | Neutral card fill |
| `grey-700` | `#2F2F2F` | Dark card fill |
| `paper` | `#F5F5F5` | Light sections (Tailwind `neutral-100`) |
| `white` | `#FFFFFF` | Text on dark, inputs |
| **`green`** | **`#86DEAD`** | **Brand accent**: links, contact form panel |
| `green-soft` | Tailwind `green-100` / `green-200` | Quote marks, highlighted words in testimonials, cursor pill |
| `signal-red` | `#FE0100` | Redact-reveal block color (optional accent) |
| `brick-red` | `#CE2017` | Card back color (optional accent) |

### Opacity scale for text on dark

- `white/90`: quotes and emphasized body
- `white/70`: body copy and taglines
- `white/60`: separators (e.g. the "/" in "01/05")
- `white/20`: hairline dividers

### Opacity scale for text on light

- `black/50`: secondary text
- `black/40`: placeholders, clock, meta
- `black/30`: hints
- `rgba(20,20,20,0.25)`: inactive tab labels, rising to `0.35` on hover

### Rules

- The green never appears as a large background, except the contact form panel.
- Borders are translucent black or white (`black/40` becomes `black` on hover). They are never colored.

---

## 3. Typography

### Families

| Role | Family | Notes |
|---|---|---|
| **Display / headlines / numbers** | **Instrument Serif** (400, regular and italic) | Primary voice. Use it large and tightly tracked. |
| **Body / UI** | **Instrument Sans** | Default body font. |
| Structural sans | Helvetica Neue LT Pro **Extended** (300/400/500/700) | Wide and architectural. Used sparingly for section-level UI. |
| Subtitles | Helvetica Neue LT Pro **Condensed** (italic) | Used only for italic subtitles under project names. |

The base root size is `90%`, so 1rem = 14.4px. Body text is `text-base` on mobile and `text-lg` from md up, antialiased.

### Type scale (Tailwind classes, as used)

| Style | Spec |
|---|---|
| Hero H1 | Serif, light, `text-8xl` (mobile `text-6xl`), `leading-none tracking-tight`, white, about 60% width |
| Section title XL | Serif, `text-[6rem]` (mobile `4rem`), `uppercase tracking-tighter leading-none` |
| Index counter | Serif, `text-[6rem] font-extralight leading-none`, shown as "01" plus a `/05` suffix at `text-4xl opacity-50` |
| Section title | Serif, `text-5xl font-semibold tracking-tight` |
| Menu link | Serif, `text-6xl` (mobile `5xl`), semibold, `leading-tight` |
| Project name | Serif, `text-4xl` bold, `leading-tight` |
| Lede paragraph | Serif, `text-4xl leading-snug` (first paragraph of prose, sm and up) |
| Statement text | Instrument Sans, `text-6xl` (mobile `3xl`), light, `leading-none tracking-tight`, centered |
| Body | Instrument Sans, `text-lg`–`text-xl`, `leading-relaxed`, max width about 2xl |
| Tag / meta | Instrument Sans, `text-2xl` medium, `#5F5F5F` |
| Label | `text-sm font-bold uppercase tracking-wider` |
| Micro label | `text-[10px] font-bold uppercase tracking-wider` |
| Hint | `text-xs uppercase tracking-[0.2em]` |
| Footer | `text-sm font-light tracking-wide`, `neutral-400`, all lowercase |

### Typographic devices

- **Zero-padded indices:** "01/05" and "( 01 )".
- **Serif slash separators:** "Me / Ai", "email / phone".
- **Italic serif for warm calls to action**, e.g. *Let's Build Something*.
- **Mixed-case "Ai"**, never "AI".

---

## 4. Layout and spacing

- **Edge padding:** `p-5` on mobile and `p-8` from sm up (20px / 32px at the 90% root). Mobile content columns use `px-6`.
- **Nav bar:** fixed and transparent over content. The logo sits left and the menu toggle right. Its height is treated as 112px for pinned sections.
- **Section heights:** the hero is `100dvh`. Feature sections are at least `100vh`. Scroll-pinned sections scroll for 4–5× the viewport height.
- **Grids:**
  - About uses a 1/3 + 2/3 split with a 1px vertical rule between the columns.
  - The menu uses 2 parts media to 3 parts links.
  - The contact section is a full-width slider with a form panel pinned to the right 40% of the screen.
- **Breakpoints:** Tailwind defaults (640 / 768 / 1024). Complex scroll layouts switch to stacked mobile versions below 1024px.
- **Radius:** kept small.
  - `rounded-sm` (2px): inputs, buttons, mobile media
  - `rounded-md`: desktop video
  - `rounded-lg`: testimonial cards
  - 20px: feature cards
  - `rounded-full`: icon buttons and the cursor
- **Shadows:** rare.
  - Hard offset `2px 2px 0 rgba(0,0,0,.5)` for a brutalist "pressable" look
  - Soft side shadow `-8px 0 24px rgba(0,0,0,.15)` for an overlapping panel
- **Glass:** `backdrop-blur-sm` over `black/20` (marquee) or `black/80` / `white/80` (scrolled mobile nav).
- **Texture:** a noise overlay (200px tile, opacity 0.06, `mix-blend-overlay`) on major dark and light sections.
- **Angles:**
  - The marquee's right edge is slanted: `polygon(0 0, 90% 0, 100% 100%, 0 100%)`.
  - The section divider into the footer slopes down from left to right: `polygon(0 0, 100% 62%, 100% 100%, 0 100%)`.

---

## 5. Components

### Navigation and menu
- **Hamburger:** three 3px rounded bars. The bottom bar is short and left-aligned, and grows to full width on hover with a spring overshoot. When open, the bars cross into an X.
- **Menu toggle label:** "Menu" swaps to "Do It" on hover by sliding up.
- **Push menu:**
  - Opening it pushes the entire page down 100svh.
  - A `#0F0F0F` overlay wipes in from the top with a clip-path.
  - Link lines reveal from masks, one after another.
  - A dimmed image (25% opacity) sits on the left.
  - The bottom row holds the Hong Kong clock, a WhatsApp phone link and email.

### Hero
- Full-viewport portrait seen through **fluted/ribbed glass**: vertical refraction stripes that parallax toward the cursor.
- The large serif headline sits bottom-left.
- The tagline appears when a thin vertical white rule grows and the text slides out from behind it.
- A translucent, slanted-edge **logo marquee** runs along the bottom. It ping-pongs slowly, and client logos sit at 60% opacity, rising to 100% on hover.

### Project list (signature)
- A dark scroll-pinned showcase.
- A video column sits in the center. The active video is full brightness at 105% scale; the others drop to 10% brightness.
- The giant "01/05" counter sits top-left, and project names stack bottom-right: inactive names are `#4A4A4A`, the active one is white with a condensed italic subtitle sliding in.
- **Custom cursor:** an 84px mint circle labeled "OPEN" plus the project name in micro caps, with a hard offset shadow that collapses on press.

### Redact reveal
Text reveals line by line. A solid color block (black or signal red) wipes across each line, the text appears, then the block wipes away.

### Split cards
- One image split into three joined cards.
- On scroll, the cards separate, round their corners and flip in 3D to reveal colored backs. The outer cards tilt ±15°.
- Each back has a "( 01 )" label and a short serif description.

### About (tabbed)
- Light section. The title column reads "About" with "Me" and "Ai" beneath; the inactive tab is shown at 25% ink.
- Content slides as a carousel between tabs.
- The call to action is text plus a Phosphor bent-arrow icon that scales on hover.

### Testimonials
- A horizontal strip of portrait cards.
- The active card is in color, 10% taller and sharp. The others are 20% opacity, grayscale and slightly blurred.
- A green quote glyph sits on each card, with key phrases **bolded in soft green**.
- Attribution reads "-Name" then "Position @ Company".
- Round 48px outline arrow buttons.

### Contact form
- **Black header block:** italic serif "Let's Build Something", white/70 body text, then green email / phone links separated by a large serif slash.
- **Mint green panel:** white `rounded-sm` inputs with **deliberately staggered widths** (80%, 100%, 60%, 100%) and no outlines.
- **Submit button:** full width, black, `rounded-sm`, scales to 102% on hover.
- The Hong Kong clock sits below the panel.

### Footer
Black. A large logo, then lowercase microcopy: "© twenty thousand twenty five" and "terms | privacy".

### Buttons and links (general)
- Text links: opacity 100% → 60% on hover, or green → white on dark.
- Primary button: black fill, white text, `rounded-sm`, `py-3 px-6 text-sm font-medium`.
- Icon button: circle, `border black/40`, which becomes solid black on hover at 105% scale.
- All hover transitions take 300ms.

---

## 6. Motion

| Token | Value | Use |
|---|---|---|
| **`ease-hop`** | `cubic-bezier(0.87, 0, 0.13, 1)` | Signature ease: menu, page transitions, toggles |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Small playful overshoot (hamburger) |
| `ease-out` | GSAP `power3.out` / `power2.out` | Reveals and fades |
| `ease-in-out` | GSAP `power3.inOut` / `power4.inOut` | Carousels, flips, wipes |
| `dur-fast` | 300ms | Hovers |
| `dur-base` | 500–800ms | Carousels, card state changes |
| `dur-slow` | 1–1.5s | Menu open, section reveals, page transitions |
| `dur-hero` | 2s | Line-mask text reveals |

- **Page transitions:** the old page drops to 20% opacity and moves up 35%. The new page wipes up from the bottom with a clip-path over 1.5s (800ms on mobile).
- **Smooth scroll:** Lenis, synced with GSAP ScrollTrigger. Pinned sections scrub with scrub 1.
- **Reveals:** fire once when a section enters the viewport (top at 80–90%).
- **Reduced motion:** all animation collapses to instant.

---

## 7. Iconography and imagery

- **Icons:** Phosphor (fill and bold variants), usually 18px, used sparingly. Plain text arrows (← →) are fine too.
- **Photos:**
  - Portraits are grayscale by default and take on color when active or focused.
  - Video and imagery sit on near-black, dimmed until focused.
- **Logo:** a white wordmark SVG, inverted to black over light sections.

---

## 8. Voice and microcopy

- Short, confident and a little cheeky.
- Examples: "Do It", "More En Route", "From brief to better", "Let's Build Something", "What about Ai?", "Swipe to view".
- Spell numbers out for charm ("twenty thousand twenty five"). Use lowercase for legal and utility links.
- **Location signature:** "It's 14:32 in Hong Kong" with a sun or moon icon (day is 06:00–18:00). Time is 24-hour.
- Use slashes and parentheses as typographic ornaments.

## 9. Don'ts

- No bright gradients, no multiple accent colors, and no heavy drop shadows or large rounded "bubbly" cards.
- No generic centered max-width marketing layouts.
- Don't set headlines in sans-serif.
- Don't write "AI" in caps. Write "Ai".
