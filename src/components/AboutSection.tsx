import aboutPortraitAsset from "@/assets/ruchitha-about-headshot.png.asset.json";
import { HACKATHONS, PROFILE, SKILL_BARS, TECH_STACK, TIMELINE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <p className="mb-10 text-xs font-medium tracking-[0.22em] text-primary uppercase">
          02 — THE WAY I BUILD
        </p>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden border border-border/70 bg-surface">
              <img
                src={aboutPortraitAsset.url}
                alt="Ruchitha Aluri black-and-white studio headshot in a black blazer and white shirt"
                className="aspect-[4/5] w-full object-cover object-top grayscale contrast-105"
              />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border/60 pt-6">
              <div>
                <p className="text-xs text-muted-foreground">Based in</p>
                <p className="mt-1.5 text-sm font-medium text-foreground">{PROFILE.location}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Available for</p>
                <p className="mt-1.5 text-sm font-medium text-foreground">{PROFILE.availability}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              I turn AI ideas into systems that actually ship.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
              As a B.Tech Artificial Intelligence and Machine Learning student (8.63/10 CGPA), I
              build full-stack AI applications, agentic command centers, local-first diagnostic
              tools, and computer vision pipelines. My focus is simple: pair strong models with
              strict validation, clean APIs, and human-in-the-loop reliability.
            </p>

            <div className="mt-12 space-y-6">
              {SKILL_BARS.map((skill) => (
                <div key={skill.label}>
                  <div className="mb-2.5 flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium text-foreground">{skill.label}</span>
                    <span className="tabular-nums text-muted-foreground">{skill.percent}%</span>
                  </div>
                  <div className="h-[3px] w-full bg-border">
                    <div
                      className="h-full bg-primary transition-all duration-700"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <p className="mb-5 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Core Technical Stack
              </p>
              <div className="space-y-3.5">
                {TECH_STACK.map((group) => (
                  <div
                    key={group.category}
                    className="grid grid-cols-1 gap-1.5 sm:grid-cols-[120px_1fr] sm:items-baseline"
                  >
                    <span className="text-xs font-medium text-muted-foreground">
                      {group.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tool) => (
                        <span
                          key={tool}
                          className="border border-border/80 bg-surface px-2.5 py-0.5 text-xs text-foreground/90"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 border-t border-border">
              <p className="pt-8 pb-3 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Experience, Education &amp; Certifications
              </p>
              {TIMELINE.map((entry) => (
                <div
                  key={entry.role}
                  className="grid grid-cols-1 gap-2 border-b border-border py-5 sm:grid-cols-[140px_1fr] sm:gap-6"
                >
                  <span className="text-sm text-muted-foreground">{entry.period}</span>
                  <div>
                    <p className="text-base font-medium text-foreground">{entry.role}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{entry.org}</p>
                    {entry.detail && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground/85">
                        {entry.detail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="pb-3 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Hackathons &amp; Competitions
              </p>
              <div className="border-t border-border">
                {HACKATHONS.map((hack) => (
                  <div
                    key={hack.name}
                    className="grid grid-cols-1 gap-2 border-b border-border py-4 sm:grid-cols-[140px_1fr] sm:gap-6"
                  >
                    <span className="text-sm text-muted-foreground">{hack.year}</span>
                    <div>
                      <p className="text-base font-medium text-foreground">{hack.name}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{hack.outcome}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}