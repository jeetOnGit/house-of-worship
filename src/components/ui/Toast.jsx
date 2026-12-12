import { CheckCircle2 } from "lucide-react";

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#102747] text-[#FFFFFF] shadow-xl border border-[#D9A62E]/40"
    >
      <CheckCircle2 className="w-5 h-5 text-[#D9A62E] shrink-0" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}