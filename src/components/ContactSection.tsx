import { useState, type FormEvent } from "react";
import { ArrowUp, Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import resumeAsset from "@/assets/ruchitha-aluri-resume-clean.pdf.asset.json";
import { CONTACT_TOPICS, PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`[${selectedTopic}] Portfolio inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${selectedTopic}\n\n${trimmedMessage}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    toast.success("Opening your mail app with the prefilled message");
  };

  return (
    <>
      <section id="contact" className="border-t border-border bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <p className="mb-8 text-xs font-medium tracking-[0.22em] text-primary uppercase">
            04 — SAY HELLO
          </p>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <h2 className="text-5xl font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-6xl">
                Have a role or project in mind?
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Tell me what your team is building. Open to Software Engineering, AI Engineering,
                and Generative AI internships.
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex items-center gap-3.5">
                  <Mail className="h-[18px] w-[18px] shrink-0 text-primary" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-foreground transition-colors hover:text-primary sm:text-base"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-3.5">
                  <MapPin className="h-[18px] w-[18px] shrink-0 text-primary" />
                  <span className="text-sm text-foreground sm:text-base">{PROFILE.fullLocation}</span>
                </div>
              </div>

              <div className="mt-10 border-t border-border pt-7">
                <p className="mb-3.5 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  Profiles & Coding Platforms
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    >
                      {social.label}
                    </a>
                  ))}
                  <a
                    href={resumeAsset.url}
                    download="Ruchitha_Aluri_Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/70 px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Resume PDF
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div>
                  <p className="mb-4 text-sm text-muted-foreground">I&apos;m interested in</p>
                  <div className="flex flex-wrap gap-2.5">
                    {CONTACT_TOPICS.map((topic) => {
                      const isSelected = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-transparent text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="editorial-input"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="editorial-input"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Tell me about the role or project
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Tell me about the role or project"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="editorial-input resize-none"
                      required
                    />
                  </div>
                </div>

                {error && <p className="text-sm text-primary">{error}</p>}
                {submitted && !error && (
                  <p className="text-sm text-muted-foreground">
                    Your mail client was opened with the message. You can also email{" "}
                    <span className="text-foreground">{PROFILE.email}</span> directly.
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-9 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-muted-foreground sm:flex-row sm:px-10">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}