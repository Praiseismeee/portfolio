import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS, SITE_META } from "../data/content";

function ComingSoonIllustration() {
  return (
    <svg
      viewBox="0 0 220 140"
      className="w-48 h-32 mx-auto text-[var(--accent-primary)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      role="img"
      aria-label="Illustration of upcoming projects"
    >
      <rect
        x="22"
        y="20"
        width="176"
        height="100"
        rx="14"
        className="text-[var(--border-color)]"
        stroke="currentColor"
      />
      <path d="M22 44 H198" className="text-[var(--border-color)]" stroke="currentColor" />
      <circle cx="40" cy="32" r="3" fill="currentColor" />
      <circle cx="52" cy="32" r="3" className="text-[var(--accent-secondary)]" fill="currentColor" />
      <circle cx="64" cy="32" r="3" className="text-[var(--text-secondary)]" fill="currentColor" />
      <path d="M74 78 L60 88 L74 98" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M146 78 L160 88 L146 98" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M116 70 L104 104"
        className="text-[var(--accent-secondary)]"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Projects() {
  useEffect(() => {
    document.title = `Projects — ${SITE_META.name}`;
  }, []);

  return (
    <PageTransition>
      <section className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            Coursework builds, hackathon prototypes, and personal experiments will
            live here.
          </p>
        </div>

        {PROJECTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.id || project.title} delay={idx * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="theme-card rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-5">
              <ComingSoonIllustration />
              <div className="space-y-2">
                <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  Coming Soon
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Projects in the Works
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-md mx-auto">
                  I&apos;m currently finishing my first semester and preparing new
                  Python, C, and web builds. Check back soon as I publish my first
                  projects!
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-secondary)] hover:underline"
                >
                  See my hackathons &amp; campus activities
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </section>
    </PageTransition>
  );
}
