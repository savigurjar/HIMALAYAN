import ThemePage, { Section, Card } from "../components/ThemePage";

const kit = [
  ["Kit", "Jersey, shorts and socks", "Check the colour your team is wearing."],
  ["Feet", "Football boots", "Clean them and check the studs and laces."],
  ["Safety", "Shin guards", "You need them to play."],
  ["Drink", "Water bottle", "Fill it before you leave."],
  ["Weather", "Warm layer", "Mountain weather can change quickly."],
  ["Documents", "ID card", "Carry it if the competition asks for one."],
];

const day = [
  ["Sleep", "Rest well", "Get a full night of sleep before the match."],
  ["Food", "Eat in good time", "Have a familiar meal a few hours before kick-off."],
  ["Time", "Arrive early", "Reach the ground in time for the warm-up your coach sets."],
];

const MatchDay = () => (
  <ThemePage back title="Match day checklist" intro="Check these before you leave home.">
    <Section eyebrow="Pack your bag" title="Kit and gear">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {kit.map(([tag, title, text]) => (
          <Card key={title} tag={tag} title={title} text={text} />
        ))}
      </div>
    </Section>
    <Section eyebrow="On the day" title="Be ready" grey>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {day.map(([tag, title, text]) => (
          <Card key={title} tag={tag} title={title} text={text} />
        ))}
      </div>
    </Section>
  </ThemePage>
);

export default MatchDay;
