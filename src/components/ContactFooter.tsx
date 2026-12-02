"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUp,
  Check,
  Clock,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const inquiryOptions = [
  "Full-Time Role",
  "QA & Automation",
  "Full-Stack Build",
  "Research / Collab",
];

type SubmitStatus = "idle" | "sending" | "sent" | "error";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState(inquiryOptions[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${portfolioData.personal.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot) return; // Spam bot trap
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(
        portfolioData.personal.email
      )}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          inquiry_type: inquiryType,
          message: message.trim(),
          _subject: `[${inquiryType}] Portfolio Inquiry from ${name.trim()}`,
          _template: "table",
          _captcha: "false",
          _honey: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === "false")) {
        throw new Error(
          data?.message ||
            "Could not reach the email delivery service. You can still send via your mail app below."
        );
      }

      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Network error while sending. Please try again or use your mail app."
      );
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrorMessage("");
    setStatus("idle");
  };

  const mailtoHref = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(
    `[${inquiryType}] Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Direct Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                <Mail className="h-3.5 w-3.5" />
                Get in Touch
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Let&apos;s build something reliable together.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Looking for a QA Automation Engineer / SDET who builds like a
                full-stack developer? Reach out directly—I typically respond
                within 24 hours.
              </p>

              {/* Direct Contact Card */}
              <div className="glass-panel mt-8 rounded-2xl p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Direct Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="truncate font-mono text-sm font-medium text-white transition-colors hover:text-emerald-300"
                  >
                    {portfolioData.personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/15 hover:text-emerald-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Phone + Location + Timezone */}
                <div className="mt-4 space-y-2.5 border-t border-white/[0.07] pt-4 text-xs text-slate-400">
                  {portfolioData.personal.phone && (
                    <a
                      href={`tel:${portfolioData.personal.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-2 text-slate-300 transition-colors hover:text-emerald-300"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="font-mono">{portfolioData.personal.phone}</span>
                    </a>
                  )}
                  <div className="flex flex-wrap gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      {portfolioData.personal.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-cyan-400" />
                      {portfolioData.personal.timezone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social & Resume Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={portfolioData.personal.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={portfolioData.personal.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition-all hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={portfolioData.personal.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
                >
                  <FileText className="h-4 w-4 text-emerald-400" />
                  Resume PDF
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Contact Form with Real Email Delivery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8">
                {status === "sent" ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                      <Check className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      Message Sent!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                      Thanks, <span className="text-slate-200">{name}</span>. Your{" "}
                      <span className="text-emerald-300">{inquiryType}</span>{" "}
                      inquiry has been delivered directly to{" "}
                      {portfolioData.personal.name}&apos;s inbox.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Invisible anti-spam honeypot */}
                    <input
                      type="text"
                      name="_honey"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {/* Inquiry Type Pills */}
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-slate-400">
                        What can I help with?
                      </label>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {inquiryOptions.map((option) => {
                          const active = inquiryType === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setInquiryType(option)}
                              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                                active
                                  ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                                  : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          disabled={status === "sending"}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Hiring Manager / Client"
                          className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          disabled={status === "sending"}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        disabled={status === "sending"}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, project, or QA challenge you're tackling..."
                        className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#070a11] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
                      />
                    </div>

                    {status === "error" && (
                      <div className="flex flex-col gap-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-200 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                          <span>{errorMessage}</span>
                        </div>
                        <a
                          href={mailtoHref}
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-amber-300/35 bg-amber-400/15 px-3 py-1.5 font-medium text-amber-100 transition-colors hover:bg-amber-400/25"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Use Mail App
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_-6px_rgba(16,185,129,0.6)] transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] bg-[#05070b] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/10 font-mono text-xs font-semibold text-emerald-300">
              {portfolioData.personal.brandMonogram}
            </span>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} {portfolioData.personal.name} · Engineered
              with Next.js &amp; Tailwind CSS.
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs text-slate-400">
            <a href="#projects" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#skills" className="transition-colors hover:text-white">
              Skills
            </a>
            <a href="#experience" className="transition-colors hover:text-white">
              Experience
            </a>
            <a
              href="#"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
