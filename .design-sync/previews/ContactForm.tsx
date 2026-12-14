import { ContactForm } from "ryanmac2";

// Desktop: the form panel is pinned to the right 40% of the contact section,
// overlapping the testimonial strip with a soft left shadow.
export const Panel = () => (
  <div className="w-[520px] h-[860px] shadow-[-8px_0_24px_rgba(0,0,0,0.15)]">
    <ContactForm />
  </div>
);
