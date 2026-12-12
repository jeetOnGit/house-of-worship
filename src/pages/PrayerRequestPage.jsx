import { useState } from "react";
import { Lock, Send } from "lucide-react";

export default function PrayerRequestPage({ onToast }) {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    request: "",
    consent: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.request.trim() || !form.consent) return;
    onToast("Your prayer request has been received by our pastoral prayer team.");
    setForm({ name: "", contact: "", request: "", consent: false });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Info & Prayer Image */}
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
            We Are Here to Pray With You
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#102747]">
            Submit a Prayer Request
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Whether you are walking through a difficult season, celebrating an answer to prayer,
            or seeking guidance, our pastoral team and elders would be honoured to pray for you.
          </p>

          <div className="rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm">
            {/* Replace with calm, respectful prayer photo */}
            <img
              src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80"
              alt="Quiet prayer moment"
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="p-6 rounded-2xl bg-[#F3F6FA] border border-stone-200/80 space-y-2.5">
            <div className="flex items-center gap-2 text-[#102747] font-semibold text-sm">
              <Lock className="w-4 h-4 text-[#D9A62E]" />
              Privacy & Care Notice
            </div>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Requests submitted here are never published publicly. They are read only by
              authorised members of our pastoral prayer team. Please note that if a message
              involves a safeguarding concern or immediate risk of harm, our team may be
              required to take appropriate care steps.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white border border-stone-200/80 shadow-sm p-6 sm:p-10 space-y-5"
        >
          <h2 className="font-serif text-2xl font-medium text-[#102747]">
            How Can We Pray for You?
          </h2>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Your Name (Optional)
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Leave blank to remain anonymous"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Email or Phone (Optional — if you'd like a follow-up)
            </label>
            <input
              type="text"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              placeholder="you@example.com or phone number"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Prayer Request *
            </label>
            <textarea
              rows={5}
              required
              value={form.request}
              onChange={(e) => setForm({ ...form, request: e.target.value })}
              placeholder="Share your prayer request here..."
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          <label className="flex items-start gap-3 text-xs text-stone-600 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-0.5 accent-[#102747]"
            />
            <span>
              I consent to my prayer request being shared confidentially with the authorised
              pastoral prayer team of The House of Worship.
            </span>
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#102747] text-white text-sm font-semibold hover:bg-[#0c1d36] transition-colors"
          >
            <Send className="w-4 h-4 text-[#D9A62E]" />
            Send Prayer Request
          </button>
        </form>
      </div>
    </div>
  );
}