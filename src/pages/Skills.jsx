import { useEffect } from "react";
import { BookOpen, Code2, Sparkles } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import { SITE_META, SKILLS } from "../data/content";

function SkillCard({ skill, badgeClass }) {
  return (
    <article className="theme-card rounded-2xl p-6 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-semibold text-[var(--text-primary)]">
          {skill.name}
        </h3>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeClass}`}>
          {skill.level}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        {skill.note}
      </p>
    </article>
  );
}

export default function Skills() {
  useEffect(() => {
    document.title = `Skills — ${SITE_META.name}`;
  }, []);

  return (
    <PageTransition>
      <section className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Skills &amp; Academics
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            A snapshot of the programming languages I actively work with and the
            tools I am currently learning.
          </p>
        </div>

        {/* Active Skills */}
        <Reveal>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                Active
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SKILLS.active.map((skill) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  badgeClass="bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Learning Skills */}
        <Reveal delay={0.08}>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[var(--accent-secondary)]" aria-hidden="true" />
              <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                Currently Learning
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SKILLS.learning.map((skill) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  badgeClass="border border-[var(--border-color)] text-[var(--accent-secondary)]"
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Coming Soon + CGPA */}
        <Reveal delay={0.14}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <article className="theme-card rounded-2xl p-6 border-dashed">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Coming Soon
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                More Skills on the Way
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {SKILLS.comingSoonNote}
              </p>
            </article>

            <article className="theme-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                  Academic Record
                </span>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mt-1 mb-2">
                  B.Tech CSE CGPA
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {SITE_META.status}
                </p>
              </div>
              <p className="mt-4 text-lg font-semibold text-[var(--accent-primary)]">
                {SKILLS.cgpa}
              </p>
            </article>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
