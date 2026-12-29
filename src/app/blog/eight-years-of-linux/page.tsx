import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronDown, Terminal, TriangleAlert, Check } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { CopyButton } from "@/components/copy-button";
import { linuxPost } from "@/data/blog";
import { chapters, comparison } from "@/data/linux-journey";
import { siteConfig } from "@/data/site";

const url = `/blog/${linuxPost.slug}`;

export const metadata: Metadata = {
  title: linuxPost.title,
  description: linuxPost.description,
  alternates: { canonical: url },
  openGraph: {
    title: linuxPost.title,
    description: linuxPost.description,
    type: "article",
    url,
    authors: [siteConfig.name],
    publishedTime: linuxPost.date,
    tags: [...linuxPost.tags],
  },
  twitter: { card: "summary_large_image", title: linuxPost.title, description: linuxPost.description },
};

function Meme({ variant }: { variant: "hacker" | "bootloader" }) {
  if (variant === "hacker") {
    return (
      <figure className="my-7 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]">
        <div className="grid grid-cols-2 divide-x divide-[var(--border)]">
          <div className="flex min-h-36 flex-col items-center justify-center gap-3 p-3 text-center sm:p-6">
            <Terminal className="size-9 text-[var(--fg)]" strokeWidth={1.4}/>
            <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--fg-subtle)]">Class 8 me</span>
            <strong className="text-sm leading-snug text-[var(--fg)]">I installed Kali. I’m a hacker now.</strong>
          </div>
          <div className="flex min-h-36 flex-col items-center justify-center gap-3 p-3 text-center sm:p-6">
            <TriangleAlert className="size-9 text-[var(--fg-muted)]" strokeWidth={1.4}/>
            <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--fg-subtle)]">My own device</span>
            <strong className="text-sm leading-snug text-[var(--fg)]">Nice try, bro.</strong>
          </div>
        </div>
        <figcaption className="border-t border-[var(--border)] px-4 py-2.5 text-center font-mono text-[10px] text-[var(--fg-subtle)]">at least the installation was successful.</figcaption>
      </figure>
    );
  }
  return (
    <figure className="my-7 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-2.5 font-mono text-[10px] text-[var(--fg-subtle)]"><Terminal className="size-4"/> my linux journey, summarized</div>
      <div className="space-y-3 p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-sm">
        <p className="flex items-start gap-2 text-[var(--fg-muted)]"><TriangleAlert className="mt-0.5 size-4 shrink-0"/> Windows crashes.</p>
        <p className="flex items-start gap-2 text-[var(--fg)]"><Check className="mt-0.5 size-4 shrink-0"/> Me: switches to Linux for stability.</p>
        <p className="flex items-start gap-2 text-[var(--fg-muted)]"><TriangleAlert className="mt-0.5 size-4 shrink-0"/> Also me: breaks GRUB.</p>
      </div>
      <figcaption className="border-t border-[var(--border)] px-4 py-2.5 text-center font-mono text-[10px] text-[var(--fg-subtle)]">at least now i get to debug my own mistakes. XD</figcaption>
    </figure>
  );
}

function ComparisonTable() {
  return (
    <div className="my-7 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]" role="region" aria-label="Operating system comparison" tabIndex={0}>
      <table className="w-full min-w-[490px] border-collapse text-left text-xs leading-relaxed sm:text-sm">
        <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)]">
          <tr>{["", "Linux", "Windows", "macOS"].map((name, i) => <th key={i} scope="col" className="px-3 py-3 font-medium sm:px-4">{name}</th>)}</tr>
        </thead>
        <tbody>{comparison.map(([label, ...values]) => <tr key={label} className="border-b border-[var(--border)] last:border-0"><th scope="row" className="px-3 py-3 text-[var(--fg)] font-medium sm:px-4">{label}</th>{values.map((value, i) => <td key={i} className="px-3 py-3 text-[var(--fg-muted)] sm:px-4">{value}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function LinuxJourneyPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-[680px] pt-2">
        <Link href="/blog" className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"><ArrowLeft className="size-3.5"/> All posts</Link>
        <article aria-labelledby="article-title">
          <header className="mt-8 border-b border-[var(--border)] pb-8 sm:mt-10">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[11px] text-[var(--fg-subtle)]">
              {linuxPost.tags.map((tag) => <span key={tag} className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1">{tag}</span>)}
            </div>
            <h1 id="article-title" className="mt-4 text-[36px] font-bold leading-[1.12] tracking-tight text-[var(--fg)] sm:text-[48px]">{linuxPost.title}<span className="text-[var(--fg-subtle)]">.</span></h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[var(--fg-muted)] sm:text-lg">{linuxPost.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image src={siteConfig.avatar} alt="" width={40} height={40} className="size-10 rounded-full border border-[var(--border)] object-cover" />
                <div><p className="text-sm font-semibold text-[var(--fg)]">{siteConfig.name}</p><p className="mt-0.5 font-mono text-[11px] text-[var(--fg-subtle)]"><time dateTime={linuxPost.date}>{linuxPost.dateLabel}</time> · {linuxPost.readTime}</p></div>
              </div>
              <CopyButton value={`${siteConfig.url}${url}`} label="Copy link" copiedLabel="Link copied" className="h-9 font-mono text-[11px]" />
            </div>
          </header>
          <details className="group mt-7 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--fg)] [&::-webkit-details-marker]:hidden">In this article <ChevronDown className="size-4 transition-transform group-open:rotate-180"/></summary>
            <nav aria-label="Article chapters" className="mt-4 grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-2">
              {chapters.map((chapter, index) => <a key={chapter.id} href={`#${chapter.id}`} className="flex items-baseline gap-2 rounded-md px-1.5 py-1 text-[12px] leading-snug text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"><span className="font-mono text-[10px] text-[var(--fg-subtle)]">{String(index + 1).padStart(2, "0")}</span>{chapter.title}</a>)}
            </nav>
          </details>
          <div className="mt-12 space-y-14">
            {chapters.map((chapter, index) => (
              <section key={chapter.id} id={chapter.id} className="scroll-mt-24">
                <h2 className="flex items-baseline gap-3 border-b border-[var(--border)] pb-3 text-[23px] font-bold tracking-tight text-[var(--fg)] sm:text-[27px]"><span className="shrink-0 font-mono text-[12px] font-normal text-[var(--fg-subtle)]">{String(index + 1).padStart(2, "0")}</span>{chapter.title}</h2>
                <div className="mt-5 space-y-[15px] text-[15.5px] leading-[1.8] text-[var(--fg-muted)] sm:text-[16px]">
                  {chapter.blocks.map((block, i) => {
                    if (block.kind === "meme") return <Meme key={i} variant={block.variant}/>;
                    if (block.kind === "comparison") return <ComparisonTable key={i}/>;
                    if (block.kind === "list") return <ul key={i} className="ml-5 list-disc space-y-1 marker:text-[var(--fg-subtle)]">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
                    return <p key={i}>{block.strong ? <strong className="font-semibold text-[var(--fg)]">{block.text}</strong> : block.text}</p>;
                  })}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
            <Link href="/blog" className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"><ArrowLeft className="size-3.5"/> Back to blog</Link>
            <a href={siteConfig.socials.x} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]">Find me on X <ArrowUpRight className="size-3.5"/></a>
          </div>
        </article>
      </div>
    </SiteShell>
  );
}
