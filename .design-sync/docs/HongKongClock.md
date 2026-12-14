---
category: Details
---
# HongKongClock

A live location signature. It shows a Phosphor sun icon (06:00–18:00) or moon icon, then "It's HH:MM in Hong Kong" in 24-hour time, and updates every minute. It's Ryan's recurring "where I am" detail, used in the menu footer and under the contact form.

- Style it with `className`. It inherits color and size.
- On dark: `text-muted text-sm`. On green or light: `text-black/40 text-xs tracking-wide`.

```tsx
<HongKongClock className="text-muted text-sm" />
```
