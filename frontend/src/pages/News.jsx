import PageShell from "../components/PageShell";
import { Photo } from "../components/ui";
import { news } from "../data/club";

const News = () => (
  <PageShell title="Latest news">
    <div className="grid md:grid-cols-3 gap-6">
      {news.map((n, i) => (
        <article key={i} className="border border-gray-200 rounded-xl overflow-hidden">
          <Photo src={n.image} alt="News photo" className="w-full aspect-video" />
          <div className="p-4">
            <p className="text-xs text-club-red">{n.date}</p>
            <h2 className="font-head uppercase text-xl">{n.title}</h2>
            <p className="mt-2 text-gray-600 whitespace-pre-line">{n.text}</p>
          </div>
        </article>
      ))}
    </div>
  </PageShell>
);

export default News;
