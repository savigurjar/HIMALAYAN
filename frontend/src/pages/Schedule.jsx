import ThemePage, { Section, Card, ComingSoon } from "../components/ThemePage";

const Schedule = () => (
  <ThemePage title="Schedule" intro="Training and matches at the club.">
    <Section eyebrow="Every week" title="Weekly Routine">
      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <Card tag="Training" title="Five days a week" text="Technical and tactical sessions." />
        <Card tag="Matches" title="Weekly practice match" />
      </div>
    </Section>
    <Section eyebrow="Timings" title="Days and Times" grey>
      <ComingSoon text="Session timings are coming soon. Contact the club for the current schedule." />
    </Section>
  </ThemePage>
);

export default Schedule;
