import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { SpotlightCard } from "@/components/motion-primitives";
import { linuxPost } from "@/data/blog";

export function BlogCard({ post = linuxPost }: { post?: typeof linuxPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fg)]">
      <SpotlightCard className="overflow-hidden p-0 transition-colors group-hover:border-[var(--border-strong)]">
        <div aria-hidden="true" className="blueprint-grid flex min-h-36 items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] p-5 sm:min-h-44">
          <div className="w-full max-w-[320px] rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2 text-[var(--fg-subtle)]">
              <div className="flex gap-1.5"><span className="size-1.5 rounded-full bg-current"/><span className="size-1.5 rounded-full bg-current opacity-55"/><span className="size-1.5 rounded-full bg-current opacity-30"/></div>
              <Terminal className="size-3.5"/>
            </div>
            <div className="space-y-1.5 px-4 py-3 font-mono text-[11px] leading-relaxed sm:text-xs">
              <div className="text-[var(--fg-subtle)]">jeet@arch ~ $ <span className="text-[var(--fg)]">whoami</span></div>
              <div className="text-[var(--fg)]">a failed hacker, now an arch user.</div>
              <div className="text-[var(--fg-subtle)]">$ <span className="inline-block h-3 w-1.5 align-middle bg-[var(--fg)]"/></div>
            </div>
          </div>
        </div>
        <div className="space-y-3 p-5 sm:p-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--fg-subtle)]">
            <time dateTime={post.date}>{post.dateLabel}</time><span>·</span><span>{post.readTime}</span>
          </p>
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">{post.title}</h3>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--fg-muted)]">{post.description}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
            {post.tags.map((tag) => <li key={tag} className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] text-[var(--fg-muted)]">{tag}</li>)}
          </ul>
        </div>
      </SpotlightCard>
    </Link>
  );
}
