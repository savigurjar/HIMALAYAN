import PageShell from "../components/PageShell";
import { Heading, Photo } from "../components/ui";
import { players } from "../data/club";

const Team = () => (
  <PageShell title="Our team">
    {["Forwards", "Midfielders", "Defenders", "Goalkeepers"].map((position) => (
      <section key={position}>
        <Heading>{position}</Heading>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {players.filter((p) => p.position === position).map((p, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden">
              <Photo src={p.image} alt="Player photo" className="w-full aspect-[3/4]" />
              <span className="absolute top-3 left-3 font-head text-4xl text-white drop-shadow">{p.number}</span>
              <p className="absolute inset-x-0 bottom-0 bg-black/70 text-white text-center font-head uppercase py-3">{p.name}</p>
            </div>
          ))}
        </div>
      </section>
    ))}
  </PageShell>
);

export default Team;
