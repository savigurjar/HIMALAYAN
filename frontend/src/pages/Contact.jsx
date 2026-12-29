import PageShell from "../components/PageShell";
import { club } from "../data/club";

const Contact = () => {
  const rows = [
    ["Phone", club.phone, `tel:${club.phone.replace(/\s/g, "")}`],
    ["Email", club.email, `mailto:${club.email}`],
    ["Location", club.address],
  ];
  return (
    <PageShell>
      <h1 className="text-3xl md:text-5xl font-bold text-[#71140B]">Contact us</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {rows.map(([label, value, href]) => (
          <div key={label} className="border border-gray-200 rounded-xl p-6">
            <p className="font-head font-bold uppercase text-club-red">{label}</p>
            {href ? <a href={href} className="hover:underline break-all">{value}</a> : <p>{value}</p>}
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default Contact;
