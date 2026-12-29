import ThemePage, { Section, ComingSoon } from "../components/ThemePage";

const Coaches = () => (
  <ThemePage title="Coaches" intro="Our players train with AFC / AIFF licensed coaches.">
    <Section eyebrow="The staff" title="Coaching Team">
      <ComingSoon text="Coach profiles are coming soon." />
    </Section>
  </ThemePage>
);

export default Coaches;
