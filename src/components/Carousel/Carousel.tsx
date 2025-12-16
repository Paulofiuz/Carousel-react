import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Slide } from "./types";
import "./Carousel.css";

interface CarouselProps {
  slides: Slide[];
}

export function Carousel({ slides }: CarouselProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!carouselRef.current) return;

    const scrollWidth = carouselRef.current.scrollWidth;
    const offsetWidth = carouselRef.current.offsetWidth;

    setWidth(scrollWidth - offsetWidth);
  }, [slides]);

  function handlePrev() {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }

  function handleNext() {
    setCurrentIndex((prev) =>
      Math.min(prev + 1, slides.length - 1)
    );
  }

  return (
    <div className="carousel-wrapper">
      <motion.button
        className="nav-button"
        onClick={handlePrev}
        disabled={currentIndex === 0}
        aria-label="Slide anterior"
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft size={22} />
      </motion.button>

      <motion.div ref={carouselRef} className="carousel">
        <motion.div
          className="inner"
          drag="x"
          animate={{ x: -currentIndex * 320 }}
          dragConstraints={{ left: -width, right: 0 }}
        >
          {slides.map((slide) => (
            <motion.div className="item" key={slide.id}>
              <img
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        className="nav-button"
        onClick={handleNext}
        disabled={currentIndex === slides.length - 1}
        aria-label="Próximo slide"
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight size={22} />
      </motion.button>
    </div>
  );
}
