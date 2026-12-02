"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const pipelines = portfolioData.heroPipelines;
  const [activeTabId, setActiveTabId] = useState(pipelines[0].id);
  const [runSeed, setRunSeed] = useState(0);
  const [completedCount, setCompletedCount] = useState(pipelines[0].checks.length);

  const activeSuite =
    pipelines.find((suite) => suite.id === activeTabId) ?? pipelines[0];

  useEffect(() => {
    setCompletedCount(0);
    const timers: ReturnType<typeof setTimeout>[] = [];

    activeSuite.checks.forEach((_, idx) => {
      const timer = setTimeout(() => {
        setCompletedCount(idx + 1);
      }, 220 * (idx + 1));
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [activeSuite, runSeed]);

  const allPassed = completedCount >= activeSuite.checks.length;

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background Architectural Grid + Soft Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-obsidian-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.14)_0%,rgba(56,189,248,0.06)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#06080d] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="min-w-0 lg:col-span-7"
          >
            {/* Profile Identity + Availability Row */}
            <div className="flex flex-wrap items-center gap-4">
              {portfolioData.personal.profileImage && (
                <div className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-400/45 via-cyan-400/25 to-transparent blur-md"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portfolioData.personal.profileImage}
                    alt={portfolioData.personal.name}
                    className="relative h-full w-full rounded-2xl border border-emerald-400/40 object-cover object-[50%_18%] shadow-lg"
                  />
                  <span
                    title="Available for opportunities"
                    className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-[#06080d] bg-emerald-400"
                  />
                </div>
              )}

              <div>
                <div className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                  {portfolioData.personal.name}
                </div>
                <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{portfolioData.personal.availability}</span>
                </div>
              </div>
            </div>

            {/* Role Tag */}
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300/90 sm:text-sm">
              {portfolioData.personal.roleBadge}
            </p>

            {/* Primary Display Headline */}
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              <span className="text-gradient-hero">Engineering software that </span>
              <span className="text-gradient-accent">ships fast</span>
              <span className="text-gradient-hero">—and never breaks.</span>
            </h1>

            {/* Value Proposition */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {portfolioData.personal.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-6px_rgba(16,185,129,0.65)] transition-all duration-200 hover:bg-emerald-400 hover:shadow-[0_0_36px_-4px_rgba(16,185,129,0.85)]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08]"
              >
                Get in Touch
              </a>

              <a
                href={portfolioData.personal.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
              >
                <FileText className="h-4 w-4 text-emerald-400" />
                Resume PDF
              </a>
            </div>

            {/* Social Links & Key Engineering Metrics */}
            <div className="mt-10 flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid grid-cols-3 gap-6 sm:gap-8">
                {portfolioData.heroMetrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.personal.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={portfolioData.personal.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quality & Engineering Runner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="relative">
              {/* Subtle outer emerald/cyan aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[26px] bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-transparent opacity-70 blur-xl"
              />

              <div className="glass-panel relative overflow-hidden rounded-2xl shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9)]">
                {/* Console Window Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                    <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                      quality-gate.ci
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRunSeed((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-200"
                    title="Re-run verification suite"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Re-run
                  </button>
                </div>

                {/* Suite Switcher Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
                  {pipelines.map((suite) => {
                    const selected = suite.id === activeSuite.id;
                    return (
                      <button
                        key={suite.id}
                        type="button"
                        onClick={() => setActiveTabId(suite.id)}
                        className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                          selected
                            ? "border border-emerald-400/30 bg-emerald-500/15 text-emerald-200"
                            : "border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                        }`}
                      >
                        {suite.label}
                      </button>
                    );
                  })}
                </div>

                {/* Command Prompt Line */}
                <div className="border-b border-white/[0.05] bg-[#070a11]/70 px-4 py-3 font-mono text-xs">
                  <div className="flex min-w-0 items-center gap-2 text-slate-300">
                    <span className="shrink-0 text-emerald-400">$</span>
                    <span className="min-w-0 truncate">{activeSuite.command}</span>
                  </div>
                </div>

                {/* Live Verification Checks */}
                <div className="space-y-2.5 p-4">
                  {activeSuite.checks.map((check, idx) => {
                    const passed = idx < completedCount;
                    const running = idx === completedCount;

                    return (
                      <div
                        key={`${activeSuite.id}-${check.name}-${runSeed}`}
                        className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                          passed
                            ? "border-emerald-500/20 bg-emerald-500/[0.05]"
                            : running
                            ? "border-cyan-400/25 bg-cyan-500/[0.05]"
                            : "border-white/[0.05] bg-white/[0.015] opacity-55"
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          {passed ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <Play
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                running ? "animate-pulse text-cyan-400" : "text-slate-600"
                              }`}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-mono text-xs font-medium text-slate-100">
                              {check.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {check.detail}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 font-mono text-[11px] text-slate-500">
                          {passed ? check.time : running ? "..." : "--"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Console Footer Summary */}
                <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className={`h-4 w-4 ${
                        allPassed ? "text-emerald-400" : "text-cyan-400 animate-pulse"
                      }`}
                    />
                    <span className="font-mono text-xs font-medium text-slate-200">
                      {allPassed ? activeSuite.summary : "Running verification checks..."}
                    </span>
                  </div>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                    {allPassed ? activeSuite.duration : "LIVE"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
