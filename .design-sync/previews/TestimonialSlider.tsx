import { TestimonialSlider } from "ryanmac2";

// Sample content = the site's own fallback testimonials (testimonialData.ts).
const testimonials = [
  { id: 1, name: "Sarah Chen", position: "Head of Digital", company: "Nexus Digital",
    quote: "Ryan transformed our digital presence with an attention to detail that exceeded every expectation. The result was nothing short of remarkable.",
    portrait: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=667&fit=crop&crop=top,faces" },
  { id: 2, name: "Marcus Williams", position: "CTO", company: "Altitude Labs",
    quote: "Working with Ryan was a masterclass in design thinking. He understood our vision before we could articulate it ourselves.",
    portrait: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=667&fit=crop&crop=top,faces" },
  { id: 3, name: "Elena Vasquez", position: "Founder", company: "Prism Studios",
    quote: "Fast, thoughtful and genuinely fun to work with. Our launch landed because the craft was obvious in every detail.",
    portrait: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=667&fit=crop&crop=top,faces" },
  { id: 4, name: "David Park", position: "Managing Partner", company: "Horizon Ventures",
    quote: "The rare partner who can hold the brand story and the build in the same head. We'd hire him again tomorrow.",
    portrait: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=667&fit=crop&crop=top,faces" },
];

// Desktop (>=1024px viewport) shows the centered GSAP strip; below that it's
// the scroll-snap mobile strip. The layout switches on window width.
// Card viewport is phone-width (cfg.overrides): the desktop strip animates its
// active-card state with GSAP, which the frozen-clock capture cannot settle.
export const OnPaper = () => (
  <section className="bg-paper py-12">
    <TestimonialSlider testimonials={testimonials} />
  </section>
);
