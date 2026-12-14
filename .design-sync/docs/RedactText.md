---
category: Motion
---
# RedactText

A line-by-line "redaction" reveal. For each line of its children, a solid block wipes across from the left, the text appears, then the block wipes away to the right. The ease is `power4.inOut`, 0.75s per wipe, with a 0.15s stagger between lines.

- Wrap one text element, such as `<p>` or `<h2>`, and style that element. The component only animates it.
- `animateOnScroll` (default true) plays the reveal once when the block reaches 90% of the viewport. Use `false` above the fold.
- The site uses `blockColor="#fe0100"` (signal red) on `bg-paper` for its statement slice, which is `text-6xl font-light leading-none tracking-tight text-center`. The default block is black. Mint `#86DEAD` works on dark.

```tsx
<section className="bg-paper text-coal min-h-screen flex items-center justify-center">
  <div className="w-3/4 text-6xl max-md:text-3xl font-light leading-none tracking-tight text-center">
    <RedactText blockColor="#fe0100"><p>Design and code from the same desk.</p></RedactText>
  </div>
</section>
```
