import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { siteConfig } from "@/data/site";
import { SiteShell } from "@/components/site-shell";
import { ProjectsArchiveClient } from "@/components/projects-archive-client";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full project archive for Jeet Pratap Singh Rajput (jpsr) — Applied AI, ML, Robotics, Linux & Systems.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  if (!siteConfig.showProjects) redirect("/");

  return (
    <SiteShell>
      <ProjectsArchiveClient />
    </SiteShell>
  );
}
