import React, { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard";
import { apiRequest } from "../utils/api";

const images = [
  {
    src: "https://mvsrec.edu.in/2025/images/gallery/gallery-lg3.jpg",
    alt: "MVSR Campus 1",
  },
  {
    src: "https://pbs.twimg.com/media/DFgjGk-UAAAwoDB.jpg",
    alt: "MVSR Campus 2",
  },
  {
    src: "https://pbs.twimg.com/media/GVA83zhXoAAU-uA?format=jpg&name=large",
    alt: "MVSR Campus 3",
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [items, setItems] = useState([]);

  // Carousel logic
  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const nextSlide = () =>
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  // Fetch lost items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await apiRequest("/api/items");
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch items", err);
      }
    };

    fetchItems();
  }, []);

  return (
    <>
      {/* ===== FULL SCREEN HERO CAROUSEL ===== */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Images */}
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Text */}
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <h1 className="text-white text-2xl md:text-4xl font-bold max-w-4xl leading-snug">
            Bringing the MVSR community together to recover lost belongings.
          </h1>
        </div>

        {/* Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white px-4 py-2 rounded-full text-xl"
        >
          ◀
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white px-4 py-2 rounded-full text-xl"
        >
          ▶
        </button>
      </section>

      {/* ===== Lost Items Section ===== */}
      <section className="max-w-6xl mx-auto mt-12 px-6 pb-16">
        <h2 className="text-2xl font-bold mb-6 text-left">Lost Items</h2>

        {items.length === 0 ? (
          <p className="text-gray-500">No lost items reported yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
