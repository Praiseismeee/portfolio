import { Mail } from "lucide-react";
import { CONTACT, SITE_META } from "../data/content";

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-secondary)]">
        <p className="text-center sm:text-left">
          &copy; {year} {SITE_META.name}. Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)] hover:underline"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{CONTACT.email}</span>
          </a>

          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)] hover:underline"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>{CONTACT.instagramHandle}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
