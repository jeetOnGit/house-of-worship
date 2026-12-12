import { useState, useEffect } from "react";
import { X, Play, Pause, Volume2, BookOpen, Calendar, Clock } from "lucide-react";

export default function SermonModal({ sermon, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  if (!sermon) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2623]/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sermon-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-56 sm:h-64 w-full">
          <img
            src={sermon.image}
            alt={sermon.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C2623]/85 via-[#1C2623]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sermon player"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FFFFFF]/90 text-[#1C2623] flex items-center justify-center hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-[#FFFFFF]">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold mb-1">
              {sermon.series}
            </span>
            <h3 id="sermon-modal-title" className="font-serif text-2xl sm:text-3xl font-medium">
              {sermon.title}
            </h3>
            <p className="text-sm text-[#F3F6FA]/85 mt-1">{sermon.speaker}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#D9A62E]" />
              {sermon.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#D9A62E]" />
              {sermon.duration}
            </span>
            {sermon.scripture && (
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#D9A62E]" />
                {sermon.scripture}
              </span>
            )}
          </div>

          {/* Audio Player Bar */}
          <div className="p-4 rounded-xl bg-[#F3F6FA] border border-stone-200/80 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause sermon" : "Play sermon"}
              className="w-11 h-11 rounded-full bg-[#102747] text-[#FFFFFF] flex items-center justify-center shrink-0 hover:bg-[#1e352e] transition-colors"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>

            <div className="flex-1 space-y-1.5">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="Sermon audio progress"
                className="w-full accent-[#102747] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-600">
                <span>{isPlaying ? "Playing Audio" : "Paused"}</span>
                <span>{sermon.duration}</span>
              </div>
            </div>

            <Volume2 className="w-5 h-5 text-[#102747] shrink-0 hidden sm:block" />
          </div>

          {/* Summary */}
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            {sermon.summary}
          </p>

          {/* Key Takeaways */}
          {sermon.takeaways?.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-stone-200">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#102747] font-semibold">
                Key Takeaways
              </h4>
              <ul className="space-y-2.5">
                {sermon.takeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-stone-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9A62E] mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}