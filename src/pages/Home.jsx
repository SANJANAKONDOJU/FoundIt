import React, { useState } from "react";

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

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full max-w-5xl mx-auto" style={{ height: 500 }}>
      {/* Carousel container */}
      <div className="relative w-full h-full bg-black overflow-hidden rounded-lg shadow-lg">
        {/* Slides */}
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? "opacity-100 z-20" : "opacity-0 z-10"
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="object-contain max-h-full max-w-full"
              style={{ maxHeight: "100%", maxWidth: "100%" }}
            />
          </div>
        ))}

        {/* Dark overlay behind text */}
        <div className="absolute inset-0 bg-black bg-opacity-50 z-30"></div>

        {/* Text overlay */}
        <div className="absolute inset-0 z-40 flex items-center justify-center px-6 text-center">
          <p className="text-white text-3xl md:text-4xl font-semibold drop-shadow-lg select-none max-w-3xl">
            Bringing the MVSR community together to help recover lost belongings on campus.
          </p>
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-3 z-50 shadow-lg"
          aria-label="Previous slide"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-3 z-50 shadow-lg"
          aria-label="Next slide"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-50">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-4 h-4 rounded-full transition-colors ${
                idx === activeIndex ? "bg-blue-600" : "bg-gray-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
