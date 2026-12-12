import { useState } from "react";
import { Heart, ShieldCheck } from "lucide-react";

const PRESETS = [25, 50, 100, 250];
const FUNDS = ["General Ministry", "City Care & Outreach", "Global Missions", "Building Fund"];

export default function GivePage({ onToast }) {
  const [frequency, setFrequency] = useState("one-time");
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [fund, setFund] = useState(FUNDS[0]);

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!finalAmount || finalAmount <= 0) return;
    onToast(
      `Thank you for your $${finalAmount} ${frequency} gift toward ${fund}.`
    );
    setCustomAmount("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Copy */}
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D9A62E] font-semibold">
            Generosity
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C2623]">
            Partner With What God Is Doing
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Your generosity fuels Sunday gatherings, next-generation ministries, local food
            pantries, and international relief partnerships.
          </p>

          <div className="p-6 rounded-2xl bg-[#F3F6FA] space-y-3">
            <div className="flex items-center gap-2 text-[#102747] font-semibold text-sm">
              <ShieldCheck className="w-5 h-5" />
              Transparent Stewardship
            </div>
            <p className="text-sm text-stone-600 leading-relaxed">
              Every contribution is tax-deductible and audited annually by an independent
              board of elders and financial stewards.
            </p>
          </div>
        </div>

        {/* Giving Card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white border border-stone-200/80 shadow-sm p-6 sm:p-10 space-y-6"
        >
          {/* Frequency Toggle */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#F3F6FA]">
            {["one-time", "monthly"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFrequency(option)}
                className={`py-2.5 rounded-full text-sm font-medium capitalize transition-colors ${
                  frequency === option
                    ? "bg-[#102747] text-[#FFFFFF]"
                    : "text-stone-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Preset Amounts */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-stone-500 font-semibold">
              Select Amount (USD)
            </label>
            <div className="grid grid-cols-4 gap-3">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmount(preset);
                    setCustomAmount("");
                  }}
                  className={`py-3 rounded-xl text-sm font-semibold border transition-colors ${
                    !customAmount && amount === preset
                      ? "border-[#102747] bg-[#102747] text-[#FFFFFF]"
                      : "border-stone-200 text-stone-700 hover:border-[#102747]"
                  }`}
                >
                  ${preset}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Or Custom Amount
            </label>
            <input
              type="number"
              min="1"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#102747]"
            />
          </div>

          {/* Fund Selector */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1.5">
              Designate Fund
            </label>
            <select
              value={fund}
              onChange={(e) => setFund(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#102747]"
            >
              {FUNDS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-semibold hover:bg-[#1e352e] transition-colors"
          >
            <Heart className="w-4 h-4 text-[#D9A62E]" />
            Give ${finalAmount || 0} {frequency === "monthly" ? "Monthly" : "Now"}
          </button>
        </form>
      </div>
    </div>
  );
}