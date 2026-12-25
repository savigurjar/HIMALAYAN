import PageShell from "../components/PageShell";
import ApplyForm from "../components/ApplyForm";
import { jerseys } from "../data/club";

const Jersey = () => (
  <PageShell title="Jerseys" intro="Wear the club colours. Send an enquiry and we will contact you.">
    <div className="grid sm:grid-cols-3 gap-6">
      {jerseys.map((j) => (
        <div key={j.name} className="rounded-2xl bg-white border border-gray-200 shadow-sm p-4 text-center">
          {j.image ? <img src={j.image} alt={j.name} className="w-full aspect-square object-cover rounded-xl" />
            : <div className="aspect-square rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">[Photo]</div>}
          <h2 className="mt-4 font-bold">{j.name}</h2>
          <p className="text-club-red">{j.price}</p>
        </div>
      ))}
    </div>
    <ApplyForm type="jersey" label="Jersey and size" options={jerseys.flatMap((j) => ["S", "M", "L", "XL"].map((s) => `${j.name} - ${s}`))} />
  </PageShell>
);

export default Jersey;
