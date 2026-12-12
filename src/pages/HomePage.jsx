import { Link } from "react-router-dom";
import { Play, Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import HeroCarousel from "../components/ui/HeroCarousel";
import HorizontalSlider from "../components/ui/HorizontalSlider";
import { SERMONS, EVENTS } from "../data";

export default function HomePage({ onSelectSermon, onSelectEvent }) {
  return (
    <div>
      <HeroCarousel />

      {/* Welcome / Service Times Strip */}
      <section className="bg-[#F3F6FA] border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#102747] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#1C2623]">Sunday Services</h3>
              <p className="text-sm text-stone-600 mt-1">9:00 AM & 11:00 AM • House Kids available</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#102747] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#1C2623]">Central Sanctuary</h3>
              <p className="text-sm text-stone-600 mt-1">240 Grace Avenue • Guest parking onsite</p>
            </div>
          </div>

          <div className="md:text-right">
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-medium hover:bg-[#1e352e] transition-colors"
            >
              Plan Your Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Sermons Slider */}
      <HorizontalSlider
        eyebrow="Recent Messages"
        title="Listen to Latest Sermons"
        viewAllTo="/sermons"
        viewAllLabel="All Sermons"
      >
        {SERMONS.map((sermon) => (
          <article
            key={sermon.id}
            onClick={() => onSelectSermon(sermon)}
            className="snap-start shrink-0 w-[300px] sm:w-[340px] rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={sermon.image}
                alt={sermon.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#1C2623]/25 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#FFFFFF]/95 text-[#102747] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 ml-0.5" />
                </span>
              </div>
            </div>
            <div className="p-5 space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                {sermon.series}
              </span>
              <h3 className="font-serif text-xl font-medium text-[#1C2623]">{sermon.title}</h3>
              <p className="text-xs text-stone-500">
                {sermon.speaker} • {sermon.duration}
              </p>
            </div>
          </article>
        ))}
      </HorizontalSlider>

      {/* Upcoming Events Slider */}
      <div className="bg-[#F3F6FA]/60 border-t border-stone-200/70">
        <HorizontalSlider
          eyebrow="Gatherings & Outreach"
          title="Upcoming Events"
          viewAllTo="/events"
          viewAllLabel="All Events"
        >
          {EVENTS.map((event) => (
            <article
              key={event.id}
              className="snap-start shrink-0 w-[300px] sm:w-[340px] rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm flex flex-col"
            >
              <img src={event.image} alt={event.title} className="h-44 w-full object-cover" />
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                    {event.category}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#1C2623]">{event.title}</h3>
                  <p className="text-xs text-stone-600 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#102747]" />
                    {event.date} • {event.time}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectEvent(event)}
                  className="w-full py-2.5 rounded-full border border-[#102747] text-[#102747] text-xs font-semibold hover:bg-[#102747] hover:text-[#FFFFFF] transition-colors"
                >
                  RSVP Now
                </button>
              </div>
            </article>
          ))}
        </HorizontalSlider>
      </div>
    </div>
  );
}