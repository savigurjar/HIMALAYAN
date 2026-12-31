import ThemePage, { Section, Card } from "../components/ThemePage";

const facilities = [
  ["Full-sized football pitches", "Room to train and play as in a real match."],
  ["Accommodation", "Residential stay for academy players."],
  ["Athletic diet", "Meals planned for players in training."],
  ["In-house physiotherapist", "Physiotherapy support at the club."],
  ["AFC / AIFF licensed coaches", "Technical and tactical training."],
  ["Practice matches", "Five days of training and weekly practice matches."],
];

const Facilities = () => (
  <ThemePage title="Facilities" intro="Where and how our players train in Kinnaur.">
    <Section eyebrow="Built for performance" title="What We Offer">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map(([title, text]) => <Card key={title} title={title} text={text} />)}
      </div>
    </Section>
    <Section eyebrow="Where we play" title="Reckong Peo Mini Stadium" grey>
      <p className="mx-auto max-w-2xl text-center text-gray-700">
        Our home stadium serves as our training ground and the hub for our programmes.
      </p>
    </Section>
  </ThemePage>
);

export default Facilities;
