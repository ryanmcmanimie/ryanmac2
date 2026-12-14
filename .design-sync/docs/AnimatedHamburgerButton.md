---
category: Navigation
---
# AnimatedHamburgerButton

The menu toggle from the fixed nav bar. It shows three 3px rounded bars; the bottom bar is short and left-aligned. `isOpen` morphs the bars into an X. Width and position transitions use the signature "hop" ease `cubic-bezier(0.87, 0, 0.13, 1)`, and the width uses a spring overshoot.

- The bars are `bg-current`, so set the color with `text-*` on a parent: `text-white` on dark sections, `text-coal` on `bg-paper`.
- It's a controlled component: keep `isOpen` in state and toggle it in `onClick`.
- Sizes: 25px on mobile, 38–43px from `sm` up.
- Pair it with an uppercase label (`text-sm tracking-wider font-bold uppercase`) reading "Menu". The site swaps the label to "Do It" on hover.
- Hover grow: put `group/toggle` on the clickable wrapper. The bottom bar then grows to full width on hover.

```tsx
const [open, setOpen] = useState(false);
<button className="group/toggle flex items-center gap-4 text-white" onClick={() => setOpen(o => !o)}>
  <AnimatedHamburgerButton isOpen={open} />
  <span className="text-sm tracking-wider font-bold uppercase">Menu</span>
</button>
```
