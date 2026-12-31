import ThemePage, { Section, Card } from "../components/ThemePage";

const steps = [
  ["5 minutes", "Easy jog", "Jog gently and add side steps and backwards running."],
  ["5 minutes", "Moving stretches", "Leg swings, walking lunges, hip circles and arm circles."],
  ["5 minutes", "Strength and balance", "Squats, planks and single leg balance. Keep your knees over your toes."],
  ["3 minutes", "Speed", "Short sprints with changes of direction, building up gradually."],
  ["5 minutes", "With the ball", "Passing, first touch and a few shots."],
];

const care = [
  ["Water", "Drink regularly", "Bring your own bottle and sip before, during and after play."],
  ["Pain", "Stop if it hurts", "Do not play through sharp pain. Tell your coach."],
  ["Head knock", "Come off at once", "After a knock to the head, stop playing and see a doctor before you return."],
];

const WarmUp = () => (
  <ThemePage back title="Warm-up guide" intro="A simple routine to get ready for training and matches.">
    <Section eyebrow="Before you play" title="Warm up in 5 steps">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {steps.map(([tag, title, text]) => (
          <Card key={title} tag={tag} title={title} text={text} />
        ))}
      </div>
    </Section>
    <Section eyebrow="Stay safe" title="Look after your body" grey>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {care.map(([tag, title, text]) => (
          <Card key={title} tag={tag} title={title} text={text} />
        ))}
      </div>
    </Section>
  </ThemePage>
);

export default WarmUp;
