import { useEffect } from "react";
import { GraduationCap, MapPin } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import { ABOUT, SITE_META } from "../data/content";

export default function About() {
  useEffect(() => {
    document.title = `About — ${SITE_META.name}`;
  }, []);

  return (
    <PageTransition>
      <section className="space-y-12">
        {/* Header + Bio + Monogram */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-start">
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              About Me
            </h1>
            {ABOUT.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            <p className="inline-flex items-center gap-2 text-sm text-[var(--accent-secondary)] pt-1">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{SITE_META.location}</span>
            </p>
          </div>

          {/* Monogram Avatar Placeholder (swap this div for an <img> when you add a photo) */}
          <div className="flex justify-center md:justify-end">
            <div
              className="theme-card w-36 h-36 sm:w-44 sm:h-44 rounded-3xl grid place-items-center select-none"
              role="img"
              aria-label={`Monogram avatar for ${SITE_META.name}`}
            >
              <div className="text-center">
                <span className="font-display text-3xl sm:text-4xl font-bold text-[var(--accent-primary)] tracking-wider">
                  {SITE_META.monogram}
                </span>
                <p className="text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mt-1">
                  Photo Soon
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <Reveal>
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Education Timeline
              </h2>
            </div>

            <ol className="relative border-l-2 border-[var(--border-color)] ml-3 space-y-8">
              {ABOUT.educationTimeline.map((item) => (
                <li key={item.institution} className="pl-7 relative">
                  <span
                    className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-[var(--bg-primary)] ${
                      item.current
                        ? "bg-[var(--accent-primary)]"
                        : "bg-[var(--accent-secondary)]"
                    }`}
                    aria-hidden="true"
                  />

                  <article className="theme-card rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                        {item.period}
                      </span>
                      <span className="text-xs text-[var(--text-secondary)]">
                        {item.location}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[var(--accent-secondary)] mt-0.5 mb-2">
                      {item.institution}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.details}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
