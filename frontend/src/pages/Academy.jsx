import { Link } from "react-router";
import ThemePage, { Section, Card } from "../components/ThemePage";

const programs = [
  {
    tag: "Year-round",
    title: "Annual Residential",
    text: "A residential academy that combines academic studies with football training, for growth on and off the field.",
  },
  {
    tag: "3–6 months",
    title: "Monthly Training Camps",
    text: "Intensive programmes with professional coaching, fitness training and competitions to build skills and gain exposure.",
  },
  {
    tag: "Women's football",
    title: "EmpowerKick",
    text: "Skill-building, networking and competitive opportunities to develop female players.",
  },
];

const offers = [
  ["Licensed coaching", "AFC / AIFF licensed coaches for technical and tactical training."],
  ["Regular practice", "Five days of training and weekly practice matches."],
  ["Full-sized pitches", "Room to train and play as in a real match."],
  ["Accommodation", "Residential stay for academy players."],
  ["Athletic diet", "Meals planned for players in training."],
  ["Physiotherapy", "In-house physiotherapist support."],
];

const explore = [
  ["/coaches", "Coaches"],
  ["/training", "Training"],
  ["/facilities", "Facilities"],
  ["/achievements", "Achievements"],
];

const photos = [
  ["/photos/academy-camp.jpg", "Players and coaches together on the training ground in Kinnaur"],
  ["/photos/academy-training.jpg", "Young players celebrating with their coaches after training"],
];

const Academy = () => (
  <ThemePage
    title="Our Academy"
    intro="Football and education together for young players in Kinnaur."
  >
    <Section eyebrow="Programmes" title="How you can train with us">
      <div className="grid md:grid-cols-3 gap-6">
        {programs.map((p) => (
          <Card key={p.title} {...p} />
        ))}
      </div>
    </Section>

    <Section eyebrow="Academy life" title="What players get" grey>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map(([title, text]) => (
          <Card key={title} title={title} text={text} />
        ))}
      </div>
    </Section>

    <Section eyebrow="Our players" title="On the ground">
      <div className="grid md:grid-cols-2 gap-6 items-start">
        {photos.map(([src, alt]) => (
          <img key={src} src={src} alt={alt} loading="lazy" className="w-full rounded-3xl shadow-lg" />
        ))}
      </div>
    </Section>

    <Section eyebrow="Home ground" title="Reckong Peo Mini Stadium">
      <p className="mx-auto max-w-2xl text-center text-gray-700">
        Our home stadium serves as our training ground and the hub for our programmes.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {explore.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            className="rounded-full border border-gray-300 px-5 py-2 font-head uppercase text-sm text-gray-700 hover:border-club-red hover:text-club-red transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>
    </Section>
  </ThemePage>
);

export default Academy;