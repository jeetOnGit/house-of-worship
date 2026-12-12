import { Link } from "react-router-dom";
import {
  Play,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Users,
  HeartHandshake,
  ExternalLink,
} from "lucide-react";
import HeroCarousel from "../components/ui/HeroCarousel";
import HorizontalSlider from "../components/ui/HorizontalSlider";
import { SERMONS, EVENTS, SITE_INFO, MISSION } from "../data";

export default function HomePage({ onSelectSermon, onSelectEvent }) {
  const mapQuery = encodeURIComponent(SITE_INFO.address);

  return (
    <div>
      <HeroCarousel />

      <section className="bg-[#F3F6FA] border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#102747] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#102747]">Sunday Services</h3>
              <p className="text-sm text-stone-600 mt-1">
                {SITE_INFO.serviceTimes} • House Kids available
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#102747] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-medium text-[#102747]">Central Sanctuary</h3>
              <p className="text-sm text-stone-600 mt-1">
                {SITE_INFO.address} • Guest parking onsite
              </p>
            </div>
          </div>

          <div className="md:text-right">
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-medium hover:bg-[#0c1d36] transition-colors"
            >
              Plan Your Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden shadow-md border border-stone-200/80">
            
            <img
              src="/images/church-family.png"
              alt="The House of Worship church family"
              className="w-full h-80 sm:h-[420px] object-cover"
            />
          </div>

          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
              About Our Church
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#102747] leading-tight">
              A Welcoming Family Rooted in Grace
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              We are a church family seeking to know God more deeply, grow through His Word,
              and share the hope and love of Jesus. Whether you are exploring faith, returning
              to church, or looking for a spiritual home, you are welcome here.
            </p>
            <blockquote className="border-l-4 border-[#D9A62E] pl-4 py-1 text-sm text-[#102747] font-medium">
              {MISSION}
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102747] text-white text-sm font-medium hover:bg-[#0c1d36] transition-colors"
              >
                Our Story & Values
                <ArrowRight className="w-4 h-4 text-[#D9A62E]" />
              </Link>
              <Link
                to="/beliefs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#102747] text-[#102747] text-sm font-medium hover:bg-[#F3F6FA] transition-colors"
              >
                What We Believe
              </Link>
            </div>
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
              <div className="absolute inset-0 bg-[#102747]/30 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#FFFFFF]/95 text-[#102747] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 ml-0.5" />
                </span>
              </div>
            </div>
            <div className="p-5 space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                {sermon.series}
              </span>
              <h3 className="font-serif text-xl font-medium text-[#102747]">{sermon.title}</h3>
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
                  <h3 className="font-serif text-xl font-medium text-[#102747]">{event.title}</h3>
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

      {/* 2. NEW: Join Us / Get Involved Section */}
      <section className="py-16 sm:py-24 bg-[#102747] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
              {SITE_INFO.tagline}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
              Join Our Church Family
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              There is a place for you here. Connect with a small group, serve on a Sunday
              ministry team, or let us pray with you this week.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 space-y-4">
              <div className="w-11 h-11 rounded-full bg-[#D9A62E]/20 text-[#D9A62E] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium">Serve in a Ministry</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Use your gifts in worship, children’s ministry, youth, hospitality, or city
                outreach.
              </p>
              <Link
                to="/ministries"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9A62E] hover:text-amber-300 transition-colors pt-1"
              >
                Explore Ministries
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 space-y-4">
              <div className="w-11 h-11 rounded-full bg-[#D9A62E]/20 text-[#D9A62E] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium">Need Prayer or Support?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Share a confidential prayer request with our pastoral team—we would be honoured
                to stand with you.
              </p>
              <Link
                to="/prayer-request"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9A62E] hover:text-amber-300 transition-colors pt-1"
              >
                Submit a Prayer Request
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D9A62E] text-[#102747] text-sm font-semibold hover:bg-[#e5b642] transition-colors"
            >
              Plan Your First Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. NEW: Map & Location Section */}
      <section className="py-16 sm:py-24 bg-[#F3F6FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
              Find Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#102747]">
              Worship With Us This Sunday
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              We are easy to reach with complimentary guest parking right outside the main
              entrance.
            </p>

            <div className="space-y-3 pt-2 text-sm text-stone-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#102747] shrink-0 mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#102747] shrink-0 mt-0.5" />
                <span>{SITE_INFO.serviceTimes}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={
                  SITE_INFO.mapUrl ||
                  `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102747] text-white text-sm font-medium hover:bg-[#0c1d36] transition-colors"
              >
                Get Directions
                <ExternalLink className="w-4 h-4 text-[#D9A62E]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-md border border-stone-200/80 bg-white h-80 sm:h-96">
            <iframe
              title={`${SITE_INFO.name} Location Map`}
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}