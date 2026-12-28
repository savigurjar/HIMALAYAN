import PageShell from "../components/PageShell";
import ApplyForm from "../components/ApplyForm";
import { jerseys } from "../data/club";

const SIZES = ["S", "M", "L", "XL"];

const Jersey = () => {
  const options = jerseys.flatMap((j) =>
    SIZES.map((s) => `${j.name} - ${s}`)
  );

  return (
    <PageShell
      title="Jerseys"
      intro="Wear the club colours. Send an enquiry and we will contact you."
    >
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {jerseys.map((j) => (
          <article
            key={j.name}
            className="group rounded-xl border border-gray-200 p-2.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-club-red hover:shadow-md"
          >
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg">
              {j.image ? (
                <img
                  src={j.image}
                  alt={j.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <span className="text-xs text-gray-400">[Photo]</span>
              )}
            </div>

            <h2 className="mt-2 text-sm font-bold leading-tight">{j.name}</h2>
            <p className="mt-0.5 text-sm font-semibold text-club-red">{j.price}</p>

            <div
              className="mt-2 flex flex-wrap justify-center gap-1"
              aria-label="Available sizes"
            >
              {SIZES.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-gray-300 px-1.5 py-0.5 text-[10px] font-medium text-gray-600"
                >
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <ApplyForm
          type="jersey"
          label="Jersey and size"
          options={options}
        />
      </div>
    </PageShell>
  );
};

export default Jersey;