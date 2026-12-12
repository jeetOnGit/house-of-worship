import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { SLIDES } from "../../data";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide]);

  return (
    <section
      className="relative h-[82vh] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#1C2623]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured church highlights"
    >
      {/* Slides */}
      {SLIDES.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1C2623]/85 via-[#1C2623]/55 to-[#1C2623]/25" />

            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl space-y-6 text-[#FFFFFF]">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D9A62E] font-medium">
                    {slide.eyebrow}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1]">
                    {slide.title}
                  </h1>
                  <p className="text-base sm:text-lg text-[#F3F6FA]/90 leading-relaxed max-w-xl">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      to={slide.ctaPrimary.path}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D9A62E] text-[#1C2623] text-sm font-semibold hover:bg-[#d4b26d] transition-colors"
                    >
                      {slide.ctaPrimary.label}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={slide.ctaSecondary.path}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FFFFFF]/40 text-[#FFFFFF] text-sm font-medium hover:bg-[#FFFFFF]/10 transition-colors"
                    >
                      {slide.ctaSecondary.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#FFFFFF]/15 backdrop-blur-sm border border-[#FFFFFF]/20 text-[#FFFFFF] items-center justify-center hover:bg-[#FFFFFF]/25 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#FFFFFF]/15 backdrop-blur-sm border border-[#FFFFFF]/20 text-[#FFFFFF] items-center justify-center hover:bg-[#FFFFFF]/25 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current
                ? "w-10 bg-[#D9A62E]"
                : "w-3 bg-[#FFFFFF]/40 hover:bg-[#FFFFFF]/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}