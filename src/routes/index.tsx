import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import portraitAsset from "@/assets/ruchitha-portrait.png.asset.json";
import resumeAsset from "@/assets/ruchitha-aluri-resume-clean.pdf.asset.json";
import { AboutSection } from "@/components/AboutSection";
import { AskAssistant } from "@/components/AskAssistant";
import { ContactSection } from "@/components/ContactSection";
import { Navbar } from "@/components/Navbar";
import { ProjectModal } from "@/components/ProjectModal";
import {
  CATEGORIES,
  PROFILE,
  SHOWCASE_ITEMS,
  STATS,
  type ProjectCategory,
  type ShowcaseItem,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ruchitha Aluri — AI & Full-Stack Engineering Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Ruchitha Aluri, B.Tech AI & ML student building agentic workflows, local-first developer diagnostics, and full-stack AI applications.",
      },
      { property: "og:title", content: "Ruchitha Aluri — AI & Full-Stack Engineering Portfolio" },
      {
        property: "og:description",
        content:
          "Explore six engineering projects spanning agentic AI, computer vision, speech analysis, and full-stack software by Ruchitha Aluri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden bg-background pt-[72px]"
        >
          <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[56%]">
            <img
              src={portraitAsset.url}
              alt="Ruchitha Aluri portrait"
              className="h-full w-full object-cover object-[center_18%] opacity-25 grayscale contrast-105 lg:opacity-95"
            />
            <div className="hero-portrait-fade absolute inset-0" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-6 py-20 sm:px-10 lg:min-h-[calc(100vh-72px)] lg:py-24">
            <div className="my-auto max-w-xl">
              <div className="mb-7 flex items-center gap-3.5">
                <span className="h-[1px] w-7 bg-primary" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase">
                  {PROFILE.eyebrow}
                </span>
              </div>

              <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]">
                {PROFILE.headline}
              </h1>

              <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
                {PROFILE.heroSummary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="border border-border/90 bg-surface/80 px-3 py-1 text-[11px] font-medium tracking-wide text-foreground/90"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full bg-elevated px-8 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Read more
                </a>
                <a
                  href="#projects"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  See the projects
                </a>
                <a
                  href={resumeAsset.url}
                  download="Ruchitha_Aluri_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume
                </a>
              </div>
            </div>

            <div className="mt-16 pt-4">
              <a
                href="#metrics"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                Scroll
              </a>
            </div>
          </div>
        </section>

        <section id="metrics" className="border-y border-border/80 bg-surface">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-6 py-10 sm:px-10 sm:py-14">
                <p className="text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                  {stat.value}
                  {stat.accent && <span className="text-primary">{stat.accent}</span>}
                </p>
                <p className="mt-2.5 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <AboutSection />

        <section id="projects" className="border-t border-border/60 bg-background py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <p className="mb-6 text-xs font-medium tracking-[0.22em] text-primary uppercase">
              03 — PROJECTS I&apos;VE BUILT
            </p>

            <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.75rem]">
              Six projects, real results.
            </h2>

            <div className="mt-9 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-transparent text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-12 border-t border-border">
              {filteredItems.map((item) => (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group grid w-full cursor-pointer grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-border py-7 text-left transition-colors hover:bg-surface/40 sm:grid-cols-[72px_1fr_170px_72px_36px] sm:px-3"
                >
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {item.number}
                  </span>
                  <span className="block">
                    <span className="block text-xl font-semibold tracking-[-0.025em] text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-xs text-muted-foreground sm:text-[13px]">
                      {item.recruiterTagline}
                    </span>
                  </span>
                  <span className="hidden text-sm text-muted-foreground sm:block">
                    {item.category}
                  </span>
                  <span className="hidden text-sm tabular-nums text-muted-foreground sm:block">
                    {item.year}
                  </span>
                  <ArrowUpRight className="h-5 w-5 justify-self-end text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <ProjectModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      <AskAssistant />
    </div>
  );
}
