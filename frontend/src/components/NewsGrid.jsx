import { Link } from "react-router";
import { news } from "../data/club";
import { Photo } from "./ui";

const NewsCard = ({ item, big }) => (
  <Link to="/news" className={`relative block overflow-hidden rounded-xl ${big ? "md:col-span-2 md:row-span-2 min-h-80" : "min-h-44"}`}>
    <Photo src={item.image} alt="News photo" className="absolute inset-0 w-full h-full" />
    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent text-white">
      <p className="text-xs">{item.date}</p>
      <h3 className={`font-head uppercase ${big ? "text-2xl md:text-3xl" : "text-lg"}`}>{item.title}</h3>
    </div>
  </Link>
);

const NewsGrid = () => (
  <div className="grid md:grid-cols-3 gap-4">
    {news.slice(0, 3).map((n, i) => <NewsCard key={i} item={n} big={i === 0} />)}
  </div>
);

export default NewsGrid;
