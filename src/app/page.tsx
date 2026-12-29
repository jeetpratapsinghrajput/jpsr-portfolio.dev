import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Terminal } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getGitHubActivity } from "@/lib/github";
import { SiteShell } from "@/components/site-shell";
import { HeroSection } from "@/components/hero-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectCard } from "@/components/project-card";
import { BlogCard } from "@/components/blog-card";
import { SkillsSection } from "@/components/skills-section";
import { GitHubHeatmap } from "@/components/github-heatmap";
import { CopyButton } from "@/components/copy-button";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import {
  Magnetic,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "@/components/motion-primitives";

async function GitHubActivitySection() {
  const data = await getGitHubActivity(siteConfig.github.username);
  return <GitHubHeatmap data={data} profileUrl={siteConfig.github.profileUrl} />;
}

function HeatmapSkeleton() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-lg bg-[var(--bg-subtle)] animate-pulse" />
        <div className="space-y-1.5">
          <div className="h-3 w-36 rounded bg-[var(--bg-subtle)] animate-pulse" />
          <div className="h-2.5 w-48 rounded bg-[var(--bg-subtle)] animate-pulse" />
        </div>
      </div>
      <div className="mt-5 h-[96px] w-full rounded-lg bg-[var(--bg-subtle)]/70 animate-pulse" />
    </div>
  );
}

export default function HomePage() {
  const featuredProjects = siteConfig.projects.filter((p) => p.featured);

  return (
    <SiteShell>
      {/* Hero + 3-Card Bento Status Row */}
      <HeroSection />

      {/* 01 About */}
      <section id="about" className="mt-16 scroll-mt-24 sm:mt-20">
        <SectionHeader index="01" title="About" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="space-y-4">
            {siteConfig.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[14.5px] leading-[1.72] text-[var(--fg-muted)]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className="h-full p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                <Terminal className="size-3.5" />
                {siteConfig.about.snapshotTitle}
              </div>

              <ul className="mt-4 space-y-2.5">
                {siteConfig.about.snapshot.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13px] leading-snug text-[var(--fg-muted)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[6px] inline-block size-1 shrink-0 rounded-full bg-[var(--fg)]/75"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* 02 Experience + Education & Certifications */}
      <div className="mt-16 sm:mt-20">
        <ExperienceSection />
      </div>

      {/* 03 Projects */}
      {siteConfig.showProjects && (
        <section id="projects" className="mt-16 scroll-mt-24 sm:mt-20">
          <SectionHeader
            index="03"
            title="Projects"
            meta="placeholders ready"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.16} className="mt-7 flex justify-center">
            <Magnetic strength={0.16}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                View Project Archive
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
          </Reveal>
        </section>
      )}

      {/* 04 Skills & Technologies */}
      <Reveal className="mt-16 sm:mt-20">
        <SkillsSection />
      </Reveal>

      {/* 05 GitHub Activity */}
      <section id="github" className="mt-16 scroll-mt-24 sm:mt-20">
        <SectionHeader
          index={siteConfig.showProjects ? "05" : "04"}
          title="GitHub Activity"
          meta={`@${siteConfig.github.username}`}
        />

        <Reveal>
          <Suspense fallback={<HeatmapSkeleton />}>
            <GitHubActivitySection />
          </Suspense>
        </Reveal>
      </section>

      {/* 06 Blog */}
      <section id="blog" className="mt-16 scroll-mt-24 sm:mt-20">
        <SectionHeader index={siteConfig.showProjects ? "06" : "05"} title="Blog" />
        <Reveal>
          <BlogCard />
        </Reveal>
        <Reveal delay={0.12} className="mt-6 flex justify-center">
          <Magnetic strength={0.16}>
            <Link href="/blog" className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]">
              View all posts <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Magnetic>
        </Reveal>
      </section>

      {/* Contact Card */}
      <section id="contact" className="mt-16 scroll-mt-24 sm:mt-20">
        <Reveal>
          <SpotlightCard className="p-5 sm:p-9" spotlightRadius={360}>
            <div className="flex flex-col items-start gap-5">
              <div className="space-y-2">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                  {siteConfig.contact.eyebrow}
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                  {siteConfig.contact.heading}
                </h2>
                <p className="max-w-[52ch] text-[14.5px] leading-relaxed text-[var(--fg-muted)]">
                  {siteConfig.contact.body}
                </p>
              </div>

              <div className="flex w-full flex-wrap items-center gap-2.5 pt-1">
                <Magnetic strength={0.18}>
                  <a
                    href={`mailto:${siteConfig.socials.email}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent-cta-bg)] px-5 text-xs font-semibold text-[var(--accent-cta-fg)] transition-transform active:scale-[0.97]"
                  >
                    <Mail className="size-3.5" />
                    Say Hello
                  </a>
                </Magnetic>

                <CopyButton
                  value={siteConfig.socials.email}
                  label={siteConfig.socials.email}
                  copiedLabel="Email copied"
                  className="h-10 max-w-full font-mono text-[11px]"
                />

                <div className="flex w-full items-center gap-1.5 sm:w-auto sm:pl-1">
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <LinkedInIcon className="size-4" />
                  </a>
                  <a
                    href={siteConfig.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <XIcon className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </section>
    </SiteShell>
  );
}
