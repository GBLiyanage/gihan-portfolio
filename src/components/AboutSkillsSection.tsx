"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  FileText,
  GitBranch,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const skillIconMap = {
  qa: ShieldCheck,
  fullstack: Code2,
  languages: BrainCircuit,
  devops: GitBranch,
} as const;

const accentStyleMap = {
  emerald: {
    iconBox: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
    pillHover: "hover:border-emerald-400/35 hover:text-emerald-200",
    topBar: "from-emerald-400/50 via-emerald-400/10 to-transparent",
  },
  cyan: {
    iconBox: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
    pillHover: "hover:border-cyan-400/35 hover:text-cyan-200",
    topBar: "from-cyan-400/50 via-cyan-400/10 to-transparent",
  },
  indigo: {
    iconBox: "border-indigo-400/25 bg-indigo-500/10 text-indigo-300",
    pillHover: "hover:border-indigo-400/35 hover:text-indigo-200",
    topBar: "from-indigo-400/50 via-indigo-400/10 to-transparent",
  },
  amber: {
    iconBox: "border-amber-400/25 bg-amber-500/10 text-amber-300",
    pillHover: "hover:border-amber-400/35 hover:text-amber-200",
    topBar: "from-amber-400/50 via-amber-400/10 to-transparent",
  },
};

export function AboutSkillsSection() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <>
      {/* About & Engineering Philosophy Section */}
      <section id="about" className="relative py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Profile Portrait + Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              {/* Profile Portrait Card */}
              <div className="glass-panel mb-7 flex items-center gap-4 rounded-2xl p-4 sm:gap-5 sm:p-5">
                <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-400/40 via-cyan-400/20 to-transparent blur-md"
                  />
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald-400/30 bg-[#0a0f1a]">
                    {!photoFailed && portfolioData.personal.profileImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={portfolioData.personal.profileImage}
                        alt={portfolioData.personal.name}
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover object-[50%_18%]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.22),transparent_70%)]">
                        <span className="font-mono text-2xl font-bold tracking-tight text-emerald-300">
                          {portfolioData.personal.brandMonogram}
                        </span>
                        <span className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-slate-400">
                          Portrait
                        </span>
                      </div>
                    )}
                  </div>
                  <span
                    title="Available for opportunities"
                    className="absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0c1018] bg-emerald-400"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-bold text-white">
                    {portfolioData.personal.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-emerald-300">
                    QA Automation Engineer &amp; SDET
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span className="truncate">{portfolioData.personal.location}</span>
                  </p>
                  <a
                    href={portfolioData.personal.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:text-emerald-300"
                  >
                    <FileText className="h-3.5 w-3.5 text-emerald-400" />
                    View Resume PDF →
                  </a>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                {portfolioData.about.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {portfolioData.about.title}
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                {portfolioData.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Right Principles Stack */}
            <div className="space-y-4 lg:col-span-7 lg:pt-2">
              {portfolioData.about.principles.map((principle, idx) => (
                <motion.div
                  key={principle.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-panel glass-panel-hover flex gap-5 rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 font-mono text-sm font-semibold text-emerald-300">
                    {principle.number}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Capabilities & Skills Matrix */}
      <section id="skills" className="relative py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              <Cpu className="h-3.5 w-3.5" />
              Technical Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              End-to-End Engineering Capabilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              A focused toolkit spanning automated quality engineering, modern
              full-stack development, AI/ML research, and CI/CD delivery.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {portfolioData.skillGroups.map((group, idx) => {
              const Icon =
                skillIconMap[group.id as keyof typeof skillIconMap] ?? Code2;
              const style = accentStyleMap[group.accent];

              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6 sm:p-7"
                >
                  {/* Top subtle hairline accent */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${style.topBar}`}
                  />

                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors duration-200 ${style.pillHover}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
