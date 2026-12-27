import PageShell from "../components/PageShell";
import { Heading, Photo } from "../components/ui";
import { club } from "../data/club";
import useGallery from "../hooks/useGallery";

const Gallery = () => {
  const photos = useGallery();

  return (
  <PageShell title="Gallery">
    <div className="grid md:grid-cols-3 gap-6">
      {photos.length === 0 && <p className="text-gray-500">Photos coming soon.</p>}
      {photos.map((g, i) => (
        <figure key={i}>
          <Photo src={g.image} alt={g.caption || "Club photo"} className="w-full aspect-video rounded-xl" />
          <figcaption className="mt-2 text-gray-600">{g.caption}</figcaption>
        </figure>
      ))}
    </div>
    <section>
      <Heading>Videos</Heading>
      <div className="grid md:grid-cols-3 gap-6">
        {club.videos.length
          ? club.videos.map((id) => <iframe key={id} className="w-full aspect-video rounded-xl" src={`https://www.youtube-nocookie.com/embed/${id}`} title="Club video" allowFullScreen />)
          : <p className="text-gray-500">Videos coming soon.</p>}
      </div>
    </section>
  </PageShell>
  );
};

export default Gallery;
