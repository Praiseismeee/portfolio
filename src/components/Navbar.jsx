import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE_META } from "../data/content";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({ isDark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
      isActive
        ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/85 backdrop-blur-md transition-colors duration-300">
      <nav
        className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
        aria-label="Primary navigation"
      >
        {/* Monogram Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-[var(--text-primary)]"
          aria-label={`${SITE_META.name} — Home`}
        >
          <span className="w-8 h-8 rounded-lg bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] grid place-items-center text-sm font-bold shadow-sm">
            {SITE_META.shortMark}
          </span>
          <span className="hidden sm:inline">{SITE_META.name}</span>
          <span className="sm:hidden">{SITE_META.monogram}</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClasses} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            aria-label={isDark ? "Switch to Nature light mode" : "Switch to Galaxy dark mode"}
            title={isDark ? "Nature (Light)" : "Galaxy (Dark)"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
