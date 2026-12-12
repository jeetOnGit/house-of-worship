import { Clock, MapPin, ArrowRight } from "lucide-react";
import { MINISTRIES } from "../data";

export default function MinistriesPage({ onSelectMinistry }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
          Find Your Place
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C2623]">
          Ministries & Community
        </h1>
        <p className="text-stone-600">
          From Sunday worship teams to neighborhood dinner tables, there is a place for you to
          belong and serve.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MINISTRIES.map((ministry) => (
          <article
            key={ministry.id}
            className="rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm flex flex-col"
          >
            <img
              src={ministry.image}
              alt={ministry.name}
              className="h-52 w-full object-cover"
            />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                  {ministry.category}
                </span>
                <h2 className="font-serif text-2xl font-medium text-[#1C2623]">
                  {ministry.name}
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">{ministry.summary}</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5 text-xs text-stone-500 pt-4 border-t border-stone-100">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#102747]" />
                    {ministry.schedule}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#102747]" />
                    {ministry.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectMinistry(ministry)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#102747] text-[#FFFFFF] text-xs font-semibold hover:bg-[#1e352e] transition-colors"
                >
                  Learn More & Join
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}