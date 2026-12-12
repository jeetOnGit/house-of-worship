import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Beliefs", to: "/beliefs" },
  { label: "Ministries", to: "/ministries" },
  { label: "Sermons", to: "/sermons" },
  { label: "Events", to: "/events" },
  { label: "Contact", to: "/visit" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${isActive
      ? "text-[#102747] font-semibold"
      : "text-stone-600 hover:text-[#102747]"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group"
        >
          <img
            src="images/logo.png"
            alt="The House of Worship"
            className="w-10 h-10 object-contain"
          />
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-wide text-[#1C2623]">
              THE HOUSE OF WORSHIP
            </span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-stone-500">
              International Fellowship
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            to="/visit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-medium hover:bg-[#1e352e] transition-colors"
          >
            Plan Your Visit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-[#102747] hover:bg-[#F3F6FA] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-stone-200 px-4 pt-2 pb-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-base ${isActive
                  ? "bg-[#F3F6FA] text-[#102747] font-semibold"
                  : "text-stone-700 hover:bg-stone-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3">
            <Link
              to="/visit"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#102747] text-[#FFFFFF] text-sm font-medium"
            >
              Plan Your Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}