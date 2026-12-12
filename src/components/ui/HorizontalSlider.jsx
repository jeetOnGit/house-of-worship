import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export default function HorizontalSlider({
  eyebrow,
  title,
  viewAllTo,
  viewAllLabel = "View All",
  children,
}) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === "left" ? -360 : 360;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            {eyebrow && (
              <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold mb-2">
                {eyebrow}
              </p>
            )}
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C2623]">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {viewAllTo && (
              <Link
                to={viewAllTo}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102747] hover:text-[#D9A62E] transition-colors mr-2"
              >
                {viewAllLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full border border-stone-300 text-[#102747] flex items-center justify-center hover:bg-[#F3F6FA] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full border border-stone-300 text-[#102747] flex items-center justify-center hover:bg-[#F3F6FA] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scroll Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>
      </div>
    </section>
  );
}