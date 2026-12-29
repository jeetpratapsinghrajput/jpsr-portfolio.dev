import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { BlogCard } from "@/components/blog-card";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Personal writing by Jeet Pratap Singh Rajput about Linux, applied AI, software engineering and things learned along the way.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <SiteShell>
      <div className="space-y-8 pt-2">
        <header className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"><ArrowLeft className="size-3.5"/> Back home</Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">Blog<span className="text-[var(--fg-subtle)]">.</span></h1>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--fg-muted)]">Personal experiences, things I&apos;m learning and my occasional technical rabbit holes.</p>
          </div>
        </header>
        <div className="grid gap-4">
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post}/>)}
        </div>
      </div>
    </SiteShell>
  );
}
