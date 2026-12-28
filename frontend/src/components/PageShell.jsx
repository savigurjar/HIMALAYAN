const PageShell = ({ title, intro, children }) => (
  <div className="bg-white text-gray-900 min-h-screen">
    <div className="bg-club-red text-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="font-head font-bold uppercase text-3xl md:text-4xl">{title}</h1>
        {intro && <p className="mt-1 text-sm text-white/90">{intro}</p>}
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">{children}</div>
  </div>
);

export default PageShell;