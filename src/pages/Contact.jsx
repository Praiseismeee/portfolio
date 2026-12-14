import { useEffect, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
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

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.title = `Contact — ${SITE_META.name}`;
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || "Sent from portfolio"}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <PageTransition>
      <section className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Get in Touch
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            I&apos;m open to internships, collaborative projects, and higher studies
            conversations. Feel free to reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-2 space-y-5">
            <article className="theme-card rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Email
              </h2>
              <p className="text-sm text-[var(--text-secondary)] break-all">
                {CONTACT.email}
              </p>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] text-sm font-medium hover:opacity-95 transition-opacity"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send an email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] text-sm font-medium hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </article>

            <article className="theme-card rounded-2xl p-6 space-y-3">
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Social
              </h2>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-secondary)] hover:underline"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram ({CONTACT.instagramHandle})</span>
              </a>
            </article>
          </Reveal>

          {/* Mailto Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="theme-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Send a Message
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                  Opens your default email client with your message prefilled.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mathew"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Praise, I'd love to connect about..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm resize-y"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-btn-bg)] text-[var(--accent-btn-text)] text-sm font-medium hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Open in Mail App
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
