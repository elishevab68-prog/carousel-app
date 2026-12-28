import { useState, useEffect } from "react";
import "./Carousel.css";
import CarouselItem from "./CarouselItem";

export default function Carousel({ images, intervalSeconds = 3 }) {
  const [selected, setSelected] = useState(0);

  function move(step) {
    setSelected((prev) => (prev + step + images.length) % images.length);
  }

  useEffect(() => {
    const id = setInterval(() => {
      setSelected((prev) => (prev + 1) % images.length);
    }, intervalSeconds * 1000);

    return () => clearInterval(id);
  }, [selected, intervalSeconds, images.length]);

  return (
    <div className="carousel">
      {images.map((src, index) => (
        index === selected && (
          <CarouselItem key={src} src={src} alt={`תמונה ${index + 1}`} />
        )
      ))}

      <button className="carousel-arrow prev" onClick={() => move(-1)}>
        ❮
      </button>
      <button className="carousel-arrow next" onClick={() => move(1)}>
        ❯
      </button>

      <div className="carousel-dots">
        {images.map((src, index) => (
          <button
            key={src}
            className={index === selected ? "carousel-dot active" : "carousel-dot"}
            onClick={() => setSelected(index)}
          />
        ))}
      </div>
    </div>
  );
}