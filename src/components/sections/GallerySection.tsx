import React, { useState, useEffect, useRef } from "react";
import gallery1 from "../../assets/gallery1.jpg";
import gallery2 from "../../assets/gallery2.jpg";
import gallery3 from "../../assets/gallery3.jpg";
import gallery4 from "../../assets/gallery4.jpg";
import gallery5 from "../../assets/gallery5.jpg";

interface ImageItem {
  id: number;
  src: string;
  alt: string;
  span: string;
}

const images: ImageItem[] = [
  { id: 1, src: gallery1, alt: "Resort View 1", span: "col-span-2 row-span-2" },
  { id: 2, src: gallery2, alt: "Resort View 2", span: "col-span-1 row-span-1" },
  { id: 3, src: gallery3, alt: "Resort View 3", span: "col-span-1 row-span-1" },
  { id: 4, src: gallery4, alt: "Resort View 4", span: "col-span-2 row-span-1" },
  { id: 5, src: gallery5, alt: "Resort View 5", span: "col-span-2 row-span-1" },
];

const Gallery: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [lightbox, setLightbox] = useState<ImageItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    const section = sectionRef.current;
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const openLightbox = (img: ImageItem) => {
    setLightbox(img);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "auto";
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-primary mb-4 inline-block relative">
            Our Gallery
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-accent rounded-full"></span>
          </h2>
          <p className="text-secondary max-w-2xl mx-auto text-lg mt-6">
            Discover the beauty and tranquility of our resort through these stunning views
          </p>
        </div>

        <div
          className={`bg-secondary/10 rounded-3xl p-6 md:p-8 lg:p-12 transition-transform duration-700 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
            {images.map((img) => (
              <div
                key={img.id}
                className={`${img.span} relative overflow-hidden rounded-2xl bg-neutral-light shadow-md hover:shadow-xl transition-transform duration-500 group cursor-pointer`}
                onClick={() => openLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    visible ? "animate-fadeIn" : "opacity-0"
                  }`}
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`text-center mt-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <button className="bg-primary hover:bg-primary/90 text-neutral-white px-8 py-3 rounded-full font-medium transition-transform duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95">
            View All Photos
          </button>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={closeLightbox}
        >
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-5xl w-[90%] max-h-[85vh] object-contain rounded-2xl shadow-2xl"
          />
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white text-3xl font-bold bg-black/50 px-4 py-1 rounded-full hover:bg-black/80 transition"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
