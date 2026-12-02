"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  const { publication } = portfolioData;

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            <Briefcase className="h-3.5 w-3.5" />
            Career Trajectory
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience, Research &amp; Credentials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Hands-on QA automation and full-stack software delivery across
            AgriTech IoT and multi-tenant SaaS platforms, paired with
            peer-reviewed IEEE AI research.
          </p>
        </div>

        {/* Vertical Experience Timeline */}
        <div className="relative mt-14 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-gradient-to-b before:from-emerald-400/50 before:via-white/10 before:to-transparent md:before:left-[19px]">
          {portfolioData.experience.map((item, idx) => (
            <motion.div
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-11 md:pl-14"
            >
              {/* Timeline Anchor Node */}
              <span className="absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-400/60 bg-[#06080d] shadow-[0_0_16px_rgba(16,185,129,0.75)] md:left-[13px]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="font-medium text-emerald-300">
                        {item.company}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start">
                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                      {item.period}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/90" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* IEEE Research & Publication Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
            <BookOpen className="h-4 w-4 text-indigo-400" />
            Research &amp; Publication
          </div>

          <div className="glass-panel glass-panel-hover relative mt-4 overflow-hidden rounded-2xl p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-400/60 via-cyan-400/40 to-transparent"
            />
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200">
                  <Sparkles className="h-3 w-3 text-indigo-300" />
                  {publication.status} · {publication.date}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                  {publication.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-cyan-300/90">
                  {publication.role} — {publication.venue}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {publication.organizer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {publication.summary}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
              {publication.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Education Qualifications */}
        <div className="mt-14">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            <GraduationCap className="h-4 w-4 text-cyan-400" />
            Education
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {portfolioData.education.map((edu) => (
              <div
                key={edu.degree}
                className="glass-panel flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className="inline-block rounded-md border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                    {edu.period}
                  </span>
                  <h4 className="mt-3 font-display text-base font-bold text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {edu.institution}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-slate-400">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mt-14">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            <Award className="h-4 w-4 text-emerald-400" />
            Professional Certifications
          </div>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.certifications.map((cert) => (
              <div
                key={cert.title}
                className="glass-panel flex items-center justify-between gap-3 rounded-xl px-4 py-3.5"
              >
                <p className="text-xs font-medium text-slate-200 sm:text-sm">
                  {cert.title}
                </p>
                <span className="shrink-0 rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                  {cert.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
