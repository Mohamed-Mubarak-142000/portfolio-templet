"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import MagneticButton from "@/components/animations/MagneticButton";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

const HOMEPAGE_PROJECT_COUNT = 7;

export default function Projects() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const visibleProjects = projects.slice(0, HOMEPAGE_PROJECT_COUNT);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: (i % 3) * 0.12,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 87%",
              toggleActions: "play none none none",
            },
          },
        );
      });
      return () => ctx.revert();
    });
  }, []);

  return (
    <section
      id="projects"
      className="relative bg-surface-2 section-padding overflow-hidden"
    >
      {/* Decorative top line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <ScrollReveal>
              <p className="text-accent text-xs font-semibold tracking-[0.4em] uppercase mb-4">
                Selected Work
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
              <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                Projects that <span className="text-gradient">speak</span>
                <br />
                for themselves
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.1}>
            <p className="text-text-secondary text-base max-w-xs md:text-right">
              Each project is a full case study — from wireframe to production.
            </p>
          </ScrollReveal>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              featuredSpan={project.featured && i === 0}
              cardRef={(el) => {
                cardsRef.current[i] = el;
              }}
              style={{ opacity: 0 }}
            />
          ))}
        </div>

        {/* View all */}
        <div className="flex justify-center mt-14">
          <MagneticButton
            as="a"
            href="/projects"
            className="group px-7 py-3 rounded-full border border-border text-white text-sm font-semibold hover:border-accent/50 hover:text-accent-light transition-all duration-300"
          >
            <span className="inline-flex items-center gap-2">
              View All Projects ({projects.length})
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
