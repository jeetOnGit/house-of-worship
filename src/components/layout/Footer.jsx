import { Link } from "react-router-dom";
import { MapPin, Clock, Mail, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "What We Believe", to: "/beliefs" },
  { label: "Ministries", to: "/ministries" },
  { label: "Sermons", to: "/sermons" },
  { label: "Events", to: "/events" },
  { label: "Gallery", to: "/gallery" },
  { label: "Prayer Request", to: "/prayer-request" },
  { label: "Give Online", to: "/give" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102747] text-[#F3F6FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="images/logo.png"
                alt="The House of Worship"
                className="w-10 h-10 object-contain"
              />
              <div>
                <h3 className="font-serif text-xl font-semibold tracking-wide text-[#FFFFFF]">
                  THE HOUSE OF WORSHIP
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D9A62E]">
                  International Fellowship
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F3F6FA]/80 max-w-md leading-relaxed">
              A sanctuary of grace, truth, and renewal. We exist to love God deeply,
              build authentic community, and serve our city with open hands.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#F3F6FA]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gatherings & Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D9A62E] font-semibold mb-4">
              Gather With Us
            </h4>
            <ul className="space-y-3 text-sm text-[#F3F6FA]/80">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D9A62E] shrink-0 mt-0.5" />
                <span>Sundays at 9:00 AM & 11:00 AM</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A62E] shrink-0 mt-0.5" />
                <span>240 Grace Avenue, Central Sanctuary</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D9A62E] shrink-0 mt-0.5" />
                <span>thehouseofworship.india@gmail.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D9A62E] shrink-0 mt-0.5" />
                <span>+ 91 933 092 4963</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F3F6FA]/60">
          <p>© {new Date().getFullYear()} The House of Worship. All rights reserved.</p>
          <p>Rooted in Grace • Built for Community</p>
        </div>
      </div>
    </footer>
  );
}