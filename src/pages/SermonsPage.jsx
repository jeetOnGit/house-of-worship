import { useState, useMemo } from "react";
import { Search, Play, Calendar, Clock } from "lucide-react";
import { SERMONS } from "../data";

export default function SermonsPage({ onSelectSermon }) {
  const [query, setQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("All");

  const seriesList = useMemo(
    () => ["All", ...new Set(SERMONS.map((s) => s.series))],
    []
  );

  const filteredSermons = useMemo(() => {
    return SERMONS.filter((sermon) => {
      const matchesSeries = selectedSeries === "All" || sermon.series === selectedSeries;
      const matchesQuery =
        sermon.title.toLowerCase().includes(query.toLowerCase()) ||
        sermon.speaker.toLowerCase().includes(query.toLowerCase()) ||
        sermon.series.toLowerCase().includes(query.toLowerCase());
      return matchesSeries && matchesQuery;
    });
  }, [query, selectedSeries]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
          Teaching Archive
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C2623]">
          Sermons & Series
        </h1>
        <p className="text-stone-600">
          Catch up on recent Sunday messages, explore past series, and revisit key takeaways.
        </p>
      </div>

      {/* Search & Series Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {seriesList.map((series) => (
            <button
              key={series}
              type="button"
              onClick={() => setSelectedSeries(series)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                selectedSeries === series
                  ? "bg-[#102747] text-[#FFFFFF]"
                  : "bg-[#F3F6FA] text-stone-700 hover:bg-stone-200"
              }`}
            >
              {series}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sermons or speakers..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-stone-300 bg-white text-sm focus:outline-none focus:border-[#102747]"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredSermons.length === 0 ? (
        <p className="text-stone-500 py-12 text-center">No sermons match your search.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSermons.map((sermon) => (
            <article
              key={sermon.id}
              onClick={() => onSelectSermon(sermon)}
              className="rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow cursor-pointer group flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={sermon.image}
                  alt={sermon.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#1C2623]/25 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#FFFFFF]/95 text-[#102747] flex items-center justify-center shadow-lg">
                    <Play className="w-5 h-5 ml-0.5" />
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
                    {sermon.series}
                  </span>
                  <h2 className="font-serif text-2xl font-medium text-[#1C2623]">
                    {sermon.title}
                  </h2>
                  <p className="text-sm text-stone-600 line-clamp-2">{sermon.summary}</p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D9A62E]" />
                    {sermon.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D9A62E]" />
                    {sermon.duration}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}