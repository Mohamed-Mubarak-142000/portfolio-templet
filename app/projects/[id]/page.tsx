import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { projects, getProject } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export function generateStaticParams() {
  return projects.map((p) => ({ id: String(p.id) }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const project = getProject(Number(params.id));
  if (!project) return {};
  return {
    title: `${project.title} — Mohamed Mubarak`,
    description: project.description,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const project = getProject(Number(params.id));
  if (!project) notFound();

  const otherProjects = [
    ...projects.filter(
      (p) => p.id !== project.id && p.category === project.category,
    ),
    ...projects.filter(
      (p) => p.id !== project.id && p.category !== project.category,
    ),
  ].slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-6 pb-24">
      <Link
        href="/projects"
        className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent-light"
      >
        <ArrowLeft size={15} />
        All Projects
      </Link>

      {/* Hero image */}
      <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 900px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
      </div>

      {/* Title */}
      <span className="text-text-muted text-xs font-semibold tracking-widest uppercase">
        {project.number} · {project.category}
      </span>
      <h1 className="mb-6 mt-2 font-display text-3xl font-extrabold leading-tight text-white md:text-5xl">
        {project.title}
      </h1>
      <p className="mb-8 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">
        {project.description}
      </p>

      {/* Actions */}
      <div className="mb-10 flex flex-wrap gap-3">
        {project.liveUrl !== "#" && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-sm flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:glow-md hover:bg-accent-light"
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-accent/40"
          >
            <GithubIcon width={14} height={14} />
            Source Code
          </a>
        )}
        {project.backendUrl && (
          <a
            href={project.backendUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-accent/40"
          >
            <GithubIcon width={14} height={14} />
            Backend Repo
          </a>
        )}
      </div>

      {/* Tech stack */}
      <div className="mb-16 border-t border-border pt-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-text-muted">
          Tech Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Related projects */}
      {otherProjects.length > 0 && (
        <div className="border-t border-border pt-10">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-text-muted">
            More Projects
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
