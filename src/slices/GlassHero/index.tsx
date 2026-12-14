import { FC } from "react";
import { Content, asText, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { GlassHero as GlassHeroComponent } from "@/components/GlassHero";

export type GlassHeroProps = SliceComponentProps<Content.GlassHeroSlice>;

const GlassHero: FC<GlassHeroProps> = ({ slice }) => {
  if (!slice.primary) return null;
  const { background_image_desktop, background_image_mobile, headline, tagline } =
    slice.primary;

  // Prismic images win. An empty mobile field falls back to the desktop image,
  // and the component falls back to its local default when both are empty.
  const desktopImage = isFilled.image(background_image_desktop)
    ? background_image_desktop.url
    : undefined;
  const mobileImage = isFilled.image(background_image_mobile)
    ? background_image_mobile.url
    : desktopImage;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <GlassHeroComponent
        desktopImage={desktopImage}
        mobileImage={mobileImage}
        headline={headline ? asText(headline) : undefined}
        tagline={tagline ?? undefined}
      />
    </section>
  );
};

export default GlassHero;
