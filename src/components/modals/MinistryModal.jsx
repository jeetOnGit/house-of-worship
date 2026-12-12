import { useState, useEffect } from "react";
import { X, Clock, MapPin, User } from "lucide-react";

export default function MinistryModal({ ministry, onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!ministry) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(`Thanks, ${name}! ${ministry.leader} will reach out about ${ministry.name}.`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2623]/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ministry-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] shadow-2xl border border-stone-200 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ministry modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F3F6FA] text-[#102747] flex items-center justify-center hover:bg-stone-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
          {ministry.category}
        </span>
        <h3 id="ministry-modal-title" className="font-serif text-2xl sm:text-3xl font-medium text-[#1C2623] mt-1">
          {ministry.name}
        </h3>
        <p className="text-sm text-stone-700 leading-relaxed mt-3">
          {ministry.description}
        </p>

        {/* Details */}
        <div className="mt-5 p-4 rounded-xl bg-[#F3F6FA] space-y-2 text-xs text-stone-700">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#102747]" />
            <span>{ministry.schedule}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#102747]" />
            <span>{ministry.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#102747]" />
            <span>Ministry Lead: {ministry.leader}</span>
          </div>
        </div>

        {/* Join Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-[#102747] font-semibold">
            Join This Team
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tell us a little about your interest or availability (optional)"
            className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-medium hover:bg-[#1e352e] transition-colors"
          >
            Request to Join
          </button>
        </form>
      </div>
    </div>
  );
}