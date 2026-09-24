# Slices Reference (Type Builder + Prismic CLI)

This project uses the Prismic **Type Builder** and the **Prismic CLI**. Slice Machine was removed in September 2026.

> **Rules:**
> - Never hand-edit `model.json`, `customtypes/*/index.json`, `src/slices/index.ts`, or `prismicio-types.d.ts`. Use CLI commands or the Type Builder.
> - Run every CLI command with `npx prismic`, and check `npx prismic <command> --help` before guessing syntax.
> - Commit model changes in git before running `push` or `pull`. The CLI checks git history.

---

## File Structure

```
src/slices/{SliceName}/
├── model.json      # Slice model (managed by the CLI)
├── index.tsx       # Component implementation (bootstrapped by the CLI, then edited by hand)
└── mocks.json      # Legacy Slice Machine mock data (unused; mock content is now entered in the Type Builder simulator)

src/slices/index.ts       # Slice registry (generated: `npx prismic gen slice-index`)
customtypes/{type}/
└── index.json            # Page/custom type models (managed by the CLI)

prismic.config.json       # Repository name, slice libraries, and route resolvers
prismicio-types.d.ts      # Generated types (`npx prismic gen types`)
```

Routes live in `prismic.config.json` and are read by `src/prismicio.ts`. Edit that file directly to change a route; there is no route command.

---

## Slice Model (model.json)

### Basic Structure

```json
{
  "id": "example_slice",           // snake_case
  "type": "SharedSlice",
  "name": "ExampleSlice",          // PascalCase
  "description": "Description",
  "variations": [
    {
      "id": "default",             // camelCase
      "name": "Default",           // Human-readable
      "docURL": "...",
      "version": "initial",
      "description": "Default variation",
      "imageUrl": "",
      "primary": {
        // Fields go here
      },
      "items": {}                  // Deprecated - don't use
    }
  ]
}
```

### Naming Rules

| Element | Format | Example |
|---------|--------|---------|
| Slice ID | snake_case | `hero_section` |
| Slice Name | PascalCase | `HeroSection` |
| Variation ID | camelCase | `imageRight` |
| Variation Name | Title Case | `Image Right` |
| Field API ID | snake_case | `background_image` |

---

## Field Types

### StructuredText (Rich Text)

```json
{
  "type": "StructuredText",
  "config": {
    "label": "Description",
    "placeholder": "Enter text",
    "allowTargetBlank": true,
    "single": "paragraph,strong,em,hyperlink",
    "multi": null
  }
}
```

**Config options:**
- `single` - Single block, no line breaks. Options: `paragraph`, `preformatted`, `heading1-6`, `strong`, `em`, `hyperlink`, `image`, `embed`, `list-item`, `o-list-item`
- `multi` - Multiple blocks, line breaks allowed. Same options.
- Use ONE of `single` or `multi`, not both.

**Best practices:**
- **Default permitted types:** Always use `paragraph,strong,em,hyperlink` unless otherwise specified. This allows bold, italic, and links.
- **Headers/Titles:** Use `single: "strong,em,hyperlink"` (NO paragraph). Render with `asText()` + semantic heading tag.
- Descriptions: `multi` with `paragraph,strong,em,hyperlink`
- Don't split highlighted text into separate fields

**Title pattern:**
```json
"header": {
  "type": "StructuredText",
  "config": { "label": "Header", "single": "strong,em,hyperlink" }
}
```
```tsx
import { asText } from "@prismicio/client";
<h2>{asText(slice.primary.header)}</h2>
```
Why: Developers control heading hierarchy, not editors.

### Text (Plain)

```json
{
  "type": "Text",
  "config": {
    "label": "Tagline",
    "placeholder": "Enter tagline"
  }
}
```

### Image

```json
{
  "type": "Image",
  "config": {
    "label": "Background Image",
    "constraint": {
      "width": 1920,
      "height": 1080
    },
    "thumbnails": [
      { "name": "Mobile", "width": 640, "height": 480 }
    ]
  }
}
```

**Best practices:**
- Use `constraint` for aspect ratio control
- Don't create Image fields for decorative elements (SVGs, icons, shapes)

### Link

```json
{
  "type": "Link",
  "config": {
    "label": "Button",
    "allowText": true,
    "repeat": true,
    "variants": ["Primary", "Secondary"],
    "select": null
  }
}
```

**Config options:**
- `allowText` - Enable custom display text
- `repeat` - Allow multiple links (better than Group for buttons)
- `variants` - Style options
- `select` - Restrict to: `"document"`, `"media"`, or `"web"`

### Boolean

```json
{
  "type": "Boolean",
  "config": { "label": "Show Icon" }
}
```

### Number

```json
{
  "type": "Number",
  "config": { "label": "Count" }
}
```

### Select

```json
{
  "type": "Select",
  "config": {
    "label": "Alignment",
    "options": ["Left", "Center", "Right"]
  }
}
```

### Date / Timestamp

```json
{
  "type": "Date",
  "config": { "label": "Event Date" }
}
```

```json
{
  "type": "Timestamp",
  "config": { "label": "Event Time" }
}
```

### Color

```json
{
  "type": "Color",
  "config": { "label": "Accent Color" }
}
```

### Embed

```json
{
  "type": "Embed",
  "config": { "label": "Video" }
}
```

### Group (Repeatable)

```json
{
  "type": "Group",
  "config": {
    "label": "Features",
    "fields": {
      "title": {
        "type": "Text",
        "config": { "label": "Title" }
      },
      "description": {
        "type": "StructuredText",
        "config": {
          "label": "Description",
          "multi": "paragraph"
        }
      }
    }
  }
}
```

**Use for:**
- Repeating groups of fields
- Sliders, carousels, feature lists
- Don't use for adjacent links/buttons (use Link with `repeat: true`)

---

## Component Implementation (Next.js + Tailwind)

### Imports

```tsx
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
```

### Component Structure

```tsx
export type ExampleSliceProps = SliceComponentProps<Content.ExampleSliceSlice>;

const ExampleSlice = ({ slice }: ExampleSliceProps): JSX.Element => {
  return (
    <section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      {/* Content */}
    </section>
  );
};

export default ExampleSlice;
```

### Rendering Fields

**Text:**
```tsx
<p>{slice.primary.tagline}</p>
```

**Rich Text:**
```tsx
<PrismicRichText field={slice.primary.description} />
// or plain text:
<PrismicText field={slice.primary.title} />
```

**Image:**
```tsx
<PrismicNextImage field={slice.primary.image} />
// Don't add alt prop - it comes from field
```

**Link:**
```tsx
<PrismicNextLink field={slice.primary.button}>
  {slice.primary.button.text || "Learn More"}
</PrismicNextLink>
```

**Repeatable Link:**
```tsx
{slice.primary.buttons.map((button, i) => (
  <PrismicNextLink key={i} field={button}>
    {button.text}
  </PrismicNextLink>
))}
```

**Group:**
```tsx
{slice.primary.features.map((item, i) => (
  <div key={i}>
    <h3>{item.title}</h3>
    <PrismicRichText field={item.description} />
  </div>
))}
```

### Check if Field Has Value

```tsx
import { isFilled } from "@prismicio/client";

if (isFilled.keyText(slice.primary.tagline)) { ... }
if (isFilled.richText(slice.primary.description)) { ... }
if (isFilled.image(slice.primary.image)) { ... }
if (isFilled.link(slice.primary.button)) { ... }
```

---

## Workflow

1. **Create the slice:** `npx prismic slice create` (see `--help`), or build it in the Type Builder and run `npx prismic pull`.
2. **Add fields:** `npx prismic field add` for each field. Use `npx prismic slice add-variation` for variations.
3. **Connect to a page type:** `npx prismic slice connect` adds it to the type's slice zone.
4. **Implement the component:** Edit `src/slices/{SliceName}/index.tsx`.
5. **Regenerate:** `npx prismic gen types` and `npx prismic gen slice-index` if the CLI did not already.
6. **Commit, then push:** Commit in git, then `npx prismic push`.

Use `npx prismic status` to compare local and remote models at any time.

---

## Critical Gotchas

### Missing Slice Component

**If you see:** `Could not find a component for slice type "slice_name"`

Regenerate the registry with `npx prismic gen slice-index`. Do not edit `src/slices/index.ts` by hand.

### Pull Overwrites Local Models

`npx prismic pull` treats Prismic as the source of truth. Uncommitted local model edits are lost. Commit or push first.
