---
category: Contact
---
# ContactForm

The contact block. It takes no props and fills its container height.
- **Header (black):** an italic serif "Let's Build Something", `text-white/70` body text, then mint-green email and phone links separated by a large serif "/".
- **Panel (`bg-green` #86DEAD):** white `rounded-sm` inputs with deliberately staggered widths (80%, 100%, 60%, 100%), a full-width black "Send Message" button, and a `HongKongClock` beneath.

- Desktop: pin it to the right 40% of the contact section, overlapping the testimonials, with `shadow-[-8px_0_24px_rgba(0,0,0,0.15)]`.
- Mobile: stack it full width under the testimonials.

```tsx
<div className="absolute right-0 top-0 h-full w-2/5 shadow-[-8px_0_24px_rgba(0,0,0,0.15)]">
  <ContactForm />
</div>
```
