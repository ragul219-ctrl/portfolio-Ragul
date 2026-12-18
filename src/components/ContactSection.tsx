import { FormEvent, useState } from "react";
import { Check, Copy, Github, Info, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { ContactButton } from "./ContactButton";
import { FadeIn } from "./FadeIn";

const EMAIL_ADDRESS = "ragul.p.2024.aids@rajalakshmi.edu.in";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/ragul0001?utm_source=share_via&utm_content=profile&utm_medium=member_android";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Email: ${EMAIL_ADDRESS}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || `Portfolio Inquiry from ${trimmedName}`;
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage("Please fill in your name, email, and message before sending.");
      return;
    }

    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      "",
      trimmedMessage,
    ].join("\n");

    const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    setStatusMessage(
      `Opened your default email app via mailto: fallback addressed to ${EMAIL_ADDRESS}. Because this static frontend has no backend mail server configured, sending completes inside your email client.`
    );
  };

  return (
    <section id="contact" className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-[440px] w-[440px] rounded-full bg-blue-600/15 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <FadeIn>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            07 // GET IN TOUCH
          </p>
          <h2
            className="mt-3 font-display font-extrabold uppercase leading-[1.02] tracking-tight text-white"
            style={{ fontSize: "clamp(2.25rem, 5.2vw, 4.25rem)" }}
          >
            LET&apos;S BUILD SOMETHING{" "}
            <span className="gradient-accent-text">AMAZING.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D7E2EA] sm:text-lg">
            Have an interesting idea, internship opportunity, or technology collaboration in mind?
            I&apos;d love to connect and explore possibilities.
          </p>
        </FadeIn>

        <div className="mt-9 grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Social Links */}
          <div className="space-y-6 lg:col-span-5">
            <FadeIn delay={0.08}>
              <div className="glass-card rounded-3xl p-7">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                  Direct Channels
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/65">
                          Email
                        </p>
                        <a
                          href={`mailto:${EMAIL_ADDRESS}`}
                          className="mt-0.5 block break-all text-sm font-medium text-white transition hover:text-sky-300"
                        >
                          {EMAIL_ADDRESS}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D7E2EA] transition hover:border-violet-400/50 hover:text-white"
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/65">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        Chennai, Tamil Nadu, India.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-6">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#D7E2EA]/70">
                    Connect
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-violet-400/50 hover:bg-white/[0.08]"
                    >
                      <Mail className="h-4 w-4 text-violet-400" />
                      <span>Email</span>
                    </a>

                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-sky-400/60 hover:bg-white/[0.08]"
                    >
                      <Linkedin className="h-4 w-4 text-sky-400" />
                      <span>LinkedIn</span>
                    </a>

                    {/* Replace href="#" with your real GitHub URL when available */}
                    <span
                      title="GitHub URL placeholder — update href in ContactSection.tsx & Footer.tsx"
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 bg-white/[0.02] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/75"
                    >
                      <Github className="h-4 w-4 text-violet-400" />
                      <span>GitHub (Add URL)</span>
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.14}>
              <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-7 sm:p-9">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship Opportunity / AI Collaboration"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E2EA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the opportunity, project, or idea..."
                    className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="inline-flex items-center gap-2 text-xs text-[#D7E2EA]/70">
                    <Info className="h-4 w-4 shrink-0 text-sky-400" />
                    <span>Uses mailto: fallback (no backend server configured).</span>
                  </p>

                  <ContactButton
                    type="submit"
                    label="SEND MESSAGE"
                    variant="primary"
                    icon={<Send className="h-3.5 w-3.5" />}
                  />
                </div>

                {statusMessage && (
                  <p
                    role="status"
                    className="mt-5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200"
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
