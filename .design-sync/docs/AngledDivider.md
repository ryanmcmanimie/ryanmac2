---
category: Layout
---
# AngledDivider

A section transition into the black footer. On desktop it's a black `h-28` block clipped to `polygon(0 0, 100% 62%, 100% 100%, 0 100%)`, so the edge slopes down from left to right. On mobile it's a shallow curved SVG "frown". It takes no props.

- It is `absolute -bottom-px` - put it inside a `relative` section (give that section extra bottom padding, e.g. `pb-40`), directly above `<Footer />`.
- Its parent should use the background of the section above, so the slope reads against it.

```tsx
<section className="relative bg-paper pb-40">
  …
  <AngledDivider />
</section>
<Footer />
```
