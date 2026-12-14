---
category: Layout
---
# Footer

The site footer. It's black with the white "ryanmac" wordmark (194px wide on mobile, 277px from `sm` up). Under the wordmark is the spelled-out lowercase copyright "© twenty thousand twenty five". The right side has lowercase "terms | privacy" links in `text-neutral-400` that turn white on hover. It takes no props and runs full width.

- Place it last on the page. On the site an `AngledDivider` sits directly above it, so the section above slopes into the black.

```tsx
<AngledDivider />
<Footer />
```
