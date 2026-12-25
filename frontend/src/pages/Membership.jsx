import PageShell from "../components/PageShell";
import ApplyForm from "../components/ApplyForm";
import { plans } from "../data/club";

const Membership = () => (
  <PageShell title="Membership" intro="Become part of the club.">
    <div className="grid sm:grid-cols-2 gap-6">
      {plans.map((p) => (
        <div key={p.name} className="rounded-2xl bg-white border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold">{p.name}</h2>
          <p className="text-3xl font-black text-club-red my-3">{p.price}</p>
          <ul className="space-y-1 text-gray-600 list-disc pl-5">{p.perks.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </div>
    <ApplyForm type="membership" label="Choose a plan" options={plans.map((p) => p.name)} />
  </PageShell>
);

export default Membership;
