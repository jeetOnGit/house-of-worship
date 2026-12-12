import { useState } from "react";
import { MapPin, Clock, ChevronDown } from "lucide-react";
import { FAQS } from "../data";

export default function VisitPage({ onToast }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "9:00 AM Service",
    notes: "",
  });
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onToast(`We look forward to welcoming you, ${form.name} (${form.service})!`);
    setForm({ name: "", email: "", service: "9:00 AM Service", notes: "" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
            Plan Your Visit
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C2623]">
            We Would Love to Welcome You This Sunday
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Let us know you are coming so our welcome team can greet you at the doors, help
            with kids check-in, and save you a cup of coffee.
          </p>

          <div className="space-y-4 pt-2 text-sm text-stone-700">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#102747] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1C2623]">Sunday Gatherings</p>
                <p className="text-stone-600">9:00 AM & 11:00 AM</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#102747] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1C2623]">Central Sanctuary</p>
                <p className="text-stone-600">240 Grace Avenue • Complimentary Guest Parking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white border border-stone-200/80 shadow-sm p-6 sm:p-10 space-y-5"
        >
          <h2 className="font-serif text-2xl font-medium text-[#1C2623]">Let Us Know You're Coming</h2>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Preferred Service
            </label>
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#102747]"
            >
              <option>9:00 AM Service</option>
              <option>11:00 AM Service</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Bringing Kids or Have Questions? (Optional)
            </label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Let us know how we can make your Sunday comfortable"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1e352e] transition-colors"
          >
            Plan My Visit
          </button>
        </form>
      </div>

      {/* FAQs */}
      <section className="max-w-3xl space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold">
            First-Time Visitors
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#1C2623] mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left gap-4"
                >
                  <span className="font-serif text-xl font-medium text-[#1C2623]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#102747] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-stone-600 leading-relaxed">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}