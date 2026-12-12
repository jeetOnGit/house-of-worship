import { useState, useMemo } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { EVENTS } from "../data";

export default function EventsPage({ onSelectEvent }) {
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(EVENTS.map((e) => e.category))],
    []
  );

  const filteredEvents = useMemo(
    () => (category === "All" ? EVENTS : EVENTS.filter((e) => e.category === category)),
    [category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
          Church Calendar
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C2623]">
          Upcoming Events
        </h1>
        <p className="text-stone-600">
          Reserve your spot for worship nights, newcomer lunches, and city outreach days.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              category === cat
                ? "bg-[#102747] text-[#FFFFFF]"
                : "bg-[#F3F6FA] text-stone-700 hover:bg-stone-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredEvents.map((event) => (
          <article
            key={event.id}
            className="rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm flex flex-col sm:flex-row"
          >
            <img
              src={event.image}
              alt={event.title}
              className="h-52 sm:h-auto sm:w-52 object-cover shrink-0"
            />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                  {event.category}
                </span>
                <h2 className="font-serif text-2xl font-medium text-[#1C2623]">{event.title}</h2>
                <p className="text-sm text-stone-600 leading-relaxed">{event.summary}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-stone-100">
                <div className="space-y-1 text-xs text-stone-600">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#102747]" />
                    {event.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#102747]" />
                    {event.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#102747]" />
                    {event.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectEvent(event)}
                  className="px-5 py-2.5 rounded-full bg-[#102747] text-[#FFFFFF] text-xs font-semibold hover:bg-[#1e352e] transition-colors"
                >
                  RSVP ({event.spotsLeft} spots left)
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}