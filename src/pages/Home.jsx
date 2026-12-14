import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, FolderKanban, Sparkles } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import { HOME_PREVIEWS, SITE_META } from "../data/content";

function RotatingSubtitle({ items }) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState(items[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayed(items[0]);
      return;
    }

    const currentWord = items[index];
    const speed = isDeleting ? 38 : 68;

    const timer = setTimeout(() => {
      if (!isDeleting && displayed === currentWord) {
        setTimeout(() => setIsDeleting(true), 1400);
        return;
      }

      if (isDeleting && displayed === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % items.length);
        return;
      }

      setDisplayed((prev) =>
        isDeleting
          ? currentWord.slice(0, prev.length - 1)
          : currentWord.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, index, items, prefersReduced]);

  return (
    <span className="inline-flex items-center text-[var(--accent-primary)] font-semibold">
      <span>{displayed}</span>
      {!prefersReduced && (
        <span
          className="ml-0.5 inline-block w-0.5 h-5 bg-[var(--accent-primary)] animate-pulse"
          aria-hidden="true"
        />
      )}
    </span>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = `${SITE_META.name} — Portfolio`;
  }, []);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="py-6 sm:py-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-xs sm:text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SITE_META.status}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-4">
            {SITE_META.name}
          </h1>

          <p className="text-lg sm:text-xl text-[var(--text-secondary)] mb-6 min-h-[1.75rem]">
            <RotatingSubtitle items={SITE_META.subtitles} />
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] mb-8">
            {SITE_META.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] font-medium text-sm sm:text-base shadow-sm hover:opacity-95 transition-opacity"
            >
              <FolderKanban className="w-4 h-4" aria-hidden="true" />
              View Projects
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] font-medium text-sm sm:text-base hover:border-[var(--accent-primary)] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Preview Cards */}
      <section aria-labelledby="explore-heading" className="pt-10 sm:pt-14">
        <Reveal>
          <div className="flex items-baseline justify-between mb-6">
            <h2
              id="explore-heading"
              className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
            >
              Explore
            </h2>
            <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {SITE_META.goals}
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {HOME_PREVIEWS.map((item, idx) => (
            <Reveal key={item.to} delay={idx * 0.06}>
              <Link
                to={item.to}
                className="theme-card rounded-2xl p-6 flex flex-col justify-between gap-4 h-full group"
              >
                <div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-secondary)]">
                  {item.cta}
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
