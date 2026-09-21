import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  cardRef?: (el: HTMLDivElement | null) => void;
  featuredSpan?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function ProjectCard({
  project,
  cardRef,
  featuredSpan = false,
  className = "",
  style,
}: ProjectCardProps) {
  return (
    <div
      ref={cardRef}
      className={`project-card group relative glass rounded-2xl overflow-hidden ${
        featuredSpan ? "md:col-span-2 lg:col-span-2" : ""
      } ${className}`}
      style={style}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="project-card-img object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Hover content — sits above the stretched link below. pointer-events-none so
            clicks on the rest of the image fall through to the stretched link; only the
            button row itself re-enables pointer-events. */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <div className="pointer-events-auto flex items-center flex-wrap gap-2">
            {project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white text-xs font-semibold hover:bg-accent-light transition-colors duration-300"
              >
                <ExternalLink size={12} />
                Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white text-xs font-semibold hover:border-white/50 transition-colors duration-300"
              >
                <GithubIcon width={12} height={12} />
                GitHub
              </a>
            )}
            {project.backendUrl && (
              <a
                href={project.backendUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white text-xs font-semibold hover:border-white/50 transition-colors duration-300"
              >
                <GithubIcon width={12} height={12} />
                Backend
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Stretched link — makes the whole card clickable through to the detail page */}
      <Link
        href={`/projects/${project.id}`}
        aria-label={`View ${project.title} details`}
        className="absolute inset-0 z-10"
      />

      {/* Card info */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <span className="text-text-muted text-xs font-semibold tracking-widest uppercase">
              {project.number} · {project.category}
            </span>
            <h3 className="font-display font-bold text-xl text-white mt-1 group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </div>
          <ArrowUpRight
            size={20}
            className="text-text-muted group-hover:text-accent shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
        <p className="text-text-secondary text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-text-muted border border-border rounded-full px-3 py-1 font-medium hover:border-accent/40 hover:text-text-secondary transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
