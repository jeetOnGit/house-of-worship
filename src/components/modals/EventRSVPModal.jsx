import { useState, useEffect } from "react";
import { X, Calendar, Clock, MapPin } from "lucide-react";

export default function EventRSVPModal({ event, onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!event) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(`RSVP confirmed for ${event.title} (${guests} ${guests > 1 ? "seats" : "seat"}).`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2623]/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#FFFFFF] shadow-2xl border border-stone-200 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close RSVP modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F3F6FA] text-[#102747] flex items-center justify-center hover:bg-stone-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
          Event Registration
        </span>
        <h3 id="event-modal-title" className="font-serif text-2xl sm:text-3xl font-medium text-[#1C2623] mt-1">
          {event.title}
        </h3>

        {/* Event Meta */}
        <div className="mt-4 p-4 rounded-xl bg-[#F3F6FA] space-y-2 text-xs text-stone-700">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#102747]" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#102747]" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#102747]" />
            <span>{event.location}</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-stone-600 mb-1.5">
              Number of Attendees
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Person" : "People"}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-medium hover:bg-[#1e352e] transition-colors mt-2"
          >
            Confirm RSVP
          </button>
        </form>
      </div>
    </div>
  );
}