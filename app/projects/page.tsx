import type { Metadata } from "next";
import ProjectsPageClient from "@/components/projects/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects — Mohamed Mubarak",
  description:
    "Full portfolio of web development projects — platforms, dashboards, e-commerce stores, and open-source tools built with React, Next.js, and modern tooling.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
