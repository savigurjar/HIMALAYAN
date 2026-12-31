import ThemePage, { Section, Card } from "../components/ThemePage";

const rules = [
  ["Respect", "Referees and opponents", "Accept decisions and shake hands after the match."],
  ["Team", "Support each other", "Encourage teammates. No bullying or abuse of any kind."],
  ["Effort", "Train properly", "Be on time, listen to coaches and give your best."],
  ["Fair play", "Play honestly", "No diving, cheating or deliberate fouls."],
  ["Health", "Stay clean", "No alcohol, tobacco or banned substances at club activities."],
  ["Online", "Post with care", "Do not post insults or share photos of others without permission."],
];

const CodeOfConduct = () => (
  <ThemePage back title="Player code of conduct" intro="How we behave on and off the pitch.">
    <Section eyebrow="Our standards" title="What we expect">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rules.map(([tag, title, text]) => (
          <Card key={title} tag={tag} title={title} text={text} />
        ))}
      </div>
    </Section>
  </ThemePage>
);

export default CodeOfConduct;
