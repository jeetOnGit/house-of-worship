import { useState, useMemo, useEffect } from "react";
import { X } from "lucide-react";
import { GALLERY_PHOTOS } from "../data";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePhoto, setActivePhoto] = useState(null);

  const categories = useMemo(
    () => ["All", ...new Set(GALLERY_PHOTOS.map((p) => p.category))],
    []
  );

  const filteredPhotos = useMemo(
    () =>
      selectedCategory === "All"
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
          Church Life
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#102747]">
          Our Church Family & Gallery
        </h1>
        <p className="text-stone-600">
          Moments of worship, fellowship, outreach, and celebration across our church community.
        </p>
      </div>

      {/* Theme Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-[#102747] text-white"
                : "bg-[#F3F6FA] text-stone-700 hover:bg-stone-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo) => (
          <figure
            key={photo.id}
            onClick={() => setActivePhoto(photo)}
            className="group rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm cursor-pointer"
          >
            <div className="h-64 overflow-hidden">
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <figcaption className="p-4 space-y-1">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                {photo.category}
              </span>
              <h2 className="font-serif text-xl font-medium text-[#102747]">{photo.title}</h2>
              <p className="text-xs text-stone-600">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#102747]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-[#102747] flex items-center justify-center hover:bg-white"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="p-5 sm:p-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                {activePhoto.category}
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#102747] mt-1">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-stone-600 mt-1">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}