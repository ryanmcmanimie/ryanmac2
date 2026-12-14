---
category: Providers
---
# LogosProvider

A context provider that supplies the client logos `LogoMarquee` reads. `logos` has the shape `{ data: { logos: [{ logo: { url, alt, dimensions: { width, height } } }] } }`. Passing `null` makes the marquee render nothing.
