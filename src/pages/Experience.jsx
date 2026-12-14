import { useEffect } from "react";
import { Award } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import { EXPERIENCE, SITE_META } from "../data/content";

export default function Experience() {
  useEffect(() => {
    document.title = `Experience & Achievements — ${SITE_META.name}`;
  }, []);

  return (
    <PageTransition>
      <section className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Experience &amp; Achievements
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            Campus leadership, hackathons, and milestones from my first year in
            Computer Science and Engineering.
          </p>
        </div>

        <ol className="relative border-l-2 border-[var(--border-color)] ml-3 space-y-8">
          {EXPERIENCE.map((item, idx) => (
            <li key={item.title} className="pl-7 relative">
              <span
                className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[var(--accent-primary)] border-2 border-[var(--bg-primary)]"
                aria-hidden="true"
              />

              <Reveal delay={idx * 0.08}>
                <article className="theme-card rounded-2xl p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      {item.period}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="text-sm font-medium text-[var(--accent-secondary)]">
                    {item.organization}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </PageTransition>
  );
}
