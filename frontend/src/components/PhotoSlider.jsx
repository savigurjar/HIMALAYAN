import { useEffect, useState } from "react";
import { Photo } from "./ui";

const PhotoSlider = ({ images = [], alt, className = "" }) => {
  const [index, setIndex] = useState(0);

  // next photo every 5 seconds
  useEffect(() => {
    if (images.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (!images.length) return <Photo src="" alt={alt} className={className} />;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {images.map((src, i) => (
        <img key={src} src={src} alt={i === index ? alt : ""}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`} />
      ))}
    </div>
  );
};

export default PhotoSlider;