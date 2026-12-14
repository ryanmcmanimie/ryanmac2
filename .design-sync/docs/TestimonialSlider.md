---
category: Contact
---
# TestimonialSlider

A horizontal strip of portrait testimonial cards.
- **Desktop:** an infinite GSAP strip that autoplays every 5s and pauses on hover. The active card is 10% taller and in full color; the others are grayscale, 20% opacity and slightly blurred. Round 48px outline arrow buttons sit below.
- **Mobile:** native scroll-snap with 70vw cards and a pulsing "← Swipe to view →" hint.
- **Each card:** a grayscale portrait (`object-top`) under a black gradient, a mint quote glyph, the quote, "-Name", and "Position @ Company" in bold `green-100`.

- It sits on `bg-paper`. Give it at least 3 testimonials so the loop reads well.
- `portrait` takes image URLs.

```tsx
<section className="bg-paper py-16">
  <TestimonialSlider testimonials={[
    { id: 1, name: "Sarah Chen", position: "Head of Digital", company: "Nexus Digital",
      quote: "Ryan transformed our digital presence…", portrait: "https://…" },
    …
  ]} />
</section>
```
