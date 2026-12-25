export const Heading = ({ children, light }) => (
  <h2 className={`font-head font-bold uppercase text-3xl md:text-4xl mb-6 ${light ? "text-white" : "text-club-red"}`}>{children}</h2>
);

export const Section = ({ title, children }) => (
  <section className="max-w-6xl mx-auto px-4 py-12">
    {title && <Heading>{title}</Heading>}
    {children}
  </section>
);

// shows the photo, or a labelled placeholder until one is added
export const Photo = ({ src, alt, className = "" }) =>
  src ? (
    <img src={src} alt={alt} className={`object-cover ${className}`} />
  ) : (
    <div className={`bg-gradient-to-br from-club-red to-[#6e130b] text-white/80 flex items-center justify-center text-center p-2 ${className}`}>
      [{alt}]
    </div>
  );
