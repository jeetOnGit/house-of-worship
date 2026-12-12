import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, BookOpen, ArrowRight } from "lucide-react";
import { BELIEFS, SITE_INFO } from "../data";

export default function BeliefsPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
      {/* Header + Photo Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
            Statement of Faith
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#102747]">
            What We Believe
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Our faith is rooted in the historic Christian gospel and the authority of Scripture.
            Everything we do—from Sunday worship to neighbourhood service—flows from these core
            convictions.
          </p>
          <blockquote className="border-l-4 border-[#D9A62E] pl-4 py-1 text-sm italic text-[#102747]">
            “{SITE_INFO.verse}”
            <span className="block not-italic text-xs font-semibold text-stone-500 mt-1">
              — {SITE_INFO.verseRef}
            </span>
          </blockquote>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-md border border-stone-200/80">
          {/* Replace with client's open Bible or prayer photo (3:2 landscape) */}
          <img
            src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80"
            alt="Open Bible on a wooden table"
            className="w-full h-80 sm:h-96 object-cover"
          />
        </div>
      </section>

      {/* Beliefs Accordion */}
      <section className="max-w-4xl space-y-6">
        <div className="flex items-center gap-2.5 text-[#102747]">
          <BookOpen className="w-5 h-5 text-[#D9A62E]" />
          <h2 className="font-serif text-3xl font-medium">Core Doctrines</h2>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {BELIEFS.map((belief, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={belief.title} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left gap-4"
                >
                  <span className="font-serif text-2xl font-medium text-[#102747]">
                    {belief.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#102747] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                    {belief.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-3xl bg-[#F3F6FA] border border-stone-200/80 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#102747]">
            Have questions about faith or our church?
          </h3>
          <p className="text-sm text-stone-600">
            Our pastors would be glad to meet with you over coffee or pray with you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/visit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102747] text-white text-sm font-medium hover:bg-[#0c1d36] transition-colors"
          >
            Plan Your Visit
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/prayer-request"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#102747] text-[#102747] text-sm font-medium hover:bg-[#102747] hover:text-white transition-colors"
          >
            Request Prayer
          </Link>
        </div>
      </section>
    </div>
  );
}