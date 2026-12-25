import PageShell from "../components/PageShell";
import { Heading, Photo } from "../components/ui";
import { club } from "../data/club";

const Club = () => (
  <PageShell title="Our club">
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <Photo src={club.teamPhoto} alt="Team photo" className="w-full aspect-video rounded-xl" />
      <div>
        <Heading>{club.name}</Heading>
        <p className="text-gray-700">{club.about}</p>
      </div>
    </div>
    <div className="grid sm:grid-cols-3 gap-4">
      {club.values.map((v) => <p key={v} className="border border-gray-200 rounded-xl p-6 text-center font-head uppercase text-xl text-club-red">{v}</p>)}
    </div>
  </PageShell>
);

export default Club;
