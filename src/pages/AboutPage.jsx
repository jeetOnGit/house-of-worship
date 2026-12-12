import { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, Eye, ArrowRight } from "lucide-react";
import { MISSION, VISION, LEADERSHIP, VALUES } from "../data";

export default function AboutPage() {
  const [activeValue, setActiveValue] = useState(VALUES[0].id);
  const selectedValue = VALUES.find((v) => v.id === activeValue);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
      {/* Intro + Photo Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#102747]">
            Who We Are
          </h1>
          <p className="text-base text-stone-600 leading-relaxed">
            The House of Worship is a community of people gathering to worship God, learn from
            the Bible, encourage one another, and serve our neighbours. Our desire is to make
            every person feel welcomed, valued, and encouraged to take their next step in faith.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-md border border-stone-200/80">
          {/* Replace with a real church family or leadership team photograph */}
          <img
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80"
            alt="The House of Worship church family"
            className="w-full h-80 sm:h-96 object-cover"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-3xl bg-[#102747] text-white p-8 sm:p-10 space-y-4">
          <div className="w-11 h-11 rounded-full bg-white/10 text-[#D9A62E] flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
            Our Mission
          </p>
          <p className="font-serif text-2xl sm:text-3xl leading-snug">{MISSION}</p>
        </div>

        <div className="rounded-3xl bg-[#F3F6FA] border border-stone-200/80 p-8 sm:p-10 space-y-4">
          <div className="w-11 h-11 rounded-full bg-[#102747] text-[#D9A62E] flex items-center justify-center">
            <Eye className="w-5 h-5" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
            Our Vision
          </p>
          <p className="font-serif text-2xl sm:text-3xl text-[#102747] leading-snug">
            {VISION}
          </p>
        </div>
      </section>

      {/* Core Values Tabs (8 Values) */}
      <section className="bg-[#F3F6FA] rounded-3xl p-8 sm:p-12 space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
            What Guides Us
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#102747] mt-1">Core Values</h2>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {VALUES.map((val) => (
            <button
              key={val.id}
              type="button"
              onClick={() => setActiveValue(val.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                activeValue === val.id
                  ? "bg-[#102747] text-white"
                  : "bg-white text-stone-700 hover:bg-stone-100"
              }`}
            >
              {val.title}
            </button>
          ))}
        </div>

        {selectedValue && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80">
            <h3 className="font-serif text-2xl font-medium text-[#102747]">
              {selectedValue.title}
            </h3>
            <p className="text-stone-600 mt-3 leading-relaxed max-w-2xl">
              {selectedValue.description}
            </p>
          </div>
        )}
      </section>

      {/* Leadership Grid */}
      <section className="space-y-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
            Pastoral Team
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#102747] mt-1">
            Our Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {LEADERSHIP.map((leader) => (
            <div
              key={leader.id}
              className="rounded-2xl overflow-hidden bg-white border border-stone-200/80"
            >
              <img
                src={leader.image}
                alt={leader.name}
                className="h-64 w-full object-cover"
              />
              <div className="p-5 space-y-2">
                <h3 className="font-serif text-xl font-medium text-[#102747]">{leader.name}</h3>
                <p className="text-xs uppercase tracking-wider text-[#D9A62E] font-semibold">
                  {leader.role}
                </p>
                <p className="text-sm text-stone-600 leading-relaxed">{leader.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Link to Dedicated Beliefs Page */}
      <section className="rounded-3xl bg-[#F3F6FA] border border-stone-200/80 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
            Statement of Faith
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#102747]">
            Want to read what we believe?
          </h2>
          <p className="text-sm text-stone-600">
            Explore our core doctrines on Scripture, the Trinity, grace, and the life of the church.
          </p>
        </div>

        <Link
          to="/beliefs"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#102747] text-white text-sm font-medium hover:bg-[#0c1d36] transition-colors shrink-0"
        >
          Read What We Believe
          <ArrowRight className="w-4 h-4 text-[#D9A62E]" />
        </Link>
      </section>
    </div>
  );
}