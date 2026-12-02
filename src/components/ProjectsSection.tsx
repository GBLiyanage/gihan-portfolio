"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const categories: ProjectCategory[] = [
  "All",
  "QA & Automation",
  "Full-Stack",
  "AI & Research",
];

const accentBadgeMap = {
  emerald: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  amber: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  indigo: "border-indigo-400/30 bg-indigo-500/10 text-indigo-300",
};

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.category === selectedCategory
        );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              Selected Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Projects &amp; Research
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Production SaaS applications, automated web &amp; mobile QA
              frameworks, and peer-reviewed AI research. Click any project to
              explore the full case study.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                    isSelected
                      ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-200 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]"
                      : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              onClick={() => setActiveProject(project)}
              className="glass-panel glass-panel-hover group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
            >
              {/* Artwork Cover */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#070a11]">
                <Image
                  src={project.image}
                  alt={`${project.title} visual preview`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1018] via-transparent to-black/20" />

                {/* Top Category & Year Pill */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
                      accentBadgeMap[project.accent]
                    }`}
                  >
                    {project.category}
                  </span>
                  <span className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-emerald-300 sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 transition-all group-hover:border-emerald-400/40 group-hover:bg-emerald-500/15 group-hover:text-emerald-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <div className="font-mono text-xs font-semibold text-white sm:text-sm">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="rounded-md border border-white/[0.06] px-2 py-1 font-mono text-[11px] text-slate-500">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs font-medium">
                  <span className="text-emerald-400 transition-colors group-hover:text-emerald-300">
                    View Case Study →
                  </span>
                  {(project.repoUrl || project.liveUrl) && (
                    <div
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0b101b] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
            >
              {/* Modal Hero Image */}
              <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-white/10">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b101b] via-[#0b101b]/45 to-transparent" />

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-slate-200 backdrop-blur-md transition-colors hover:bg-black/80 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <span
                    className={`inline-block rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
                      accentBadgeMap[activeProject.accent]
                    }`}
                  >
                    {activeProject.category} · {activeProject.year}
                  </span>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-display text-xl font-bold text-white sm:text-3xl"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-xs text-slate-300 sm:text-sm">
                    {activeProject.tagline}
                  </p>
                </div>
              </div>

              {/* Modal Content */}
              <div className="space-y-6 p-6 sm:p-8">
                {/* Key Metrics Row */}
                <div className="grid grid-cols-3 gap-3">
                  {activeProject.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-center"
                    >
                      <div className="font-display text-lg font-bold text-emerald-300 sm:text-2xl">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Problem & Solution */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      The Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.04] p-4">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                      Architecture &amp; Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                {/* Measured Impact */}
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Outcomes
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.impact.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full Tech Stack */}
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Technologies Used
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                {(activeProject.liveUrl || activeProject.repoUrl) && (
                  <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                      >
                        Live Preview
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {activeProject.repoUrl && (
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
                      >
                        <Github className="h-4 w-4" />
                        Source Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
