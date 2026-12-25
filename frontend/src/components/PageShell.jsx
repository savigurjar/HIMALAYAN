import { Link } from "react-router";

const stripes = {
  backgroundImage: "repeating-linear-gradient(160deg, transparent 0 38px, rgba(255,255,255,0.05) 38px 46px)",
};

const PageShell = ({ title, intro, children }) => (
  <div className="bg-white text-gray-900 min-h-screen">
    <div className="bg-club-red text-white" style={stripes}>
      <div className="max-w-6xl mx-auto px-4 pt-10 pb-14">
        <p className="text-sm"><Link to="/" className="hover:underline">Home</Link> › {title}</p>
        <h1 className="mt-8 font-head font-bold uppercase text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mt-3 text-white/90">{intro}</p>}
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">{children}</div>
  </div>
);

export default PageShell;
