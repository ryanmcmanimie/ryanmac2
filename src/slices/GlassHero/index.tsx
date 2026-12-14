import { FC } from "react";
import { Content, asText } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { GlassHero as GlassHeroComponent } from "@/components/GlassHero";

export type GlassHeroProps = SliceComponentProps<Content.GlassHeroSlice>;

// Local override: the hero background is pinned to /images/ryan2.png and
// intentionally ignores the slice's background_image_* fields, so editing them
// in Prismic has no effect until this override is removed.
const HERO_IMAGE = "/images/ryan2.png";

const GlassHero: FC<GlassHeroProps> = ({ slice }) => {
  const { headline, tagline } = slice.primary;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <GlassHeroComponent
        desktopImage={HERO_IMAGE}
        mobileImage={HERO_IMAGE}
        headline={headline ? asText(headline) : undefined}
        tagline={tagline ?? undefined}
      />
    </section>
  );
};

export default GlassHero;
