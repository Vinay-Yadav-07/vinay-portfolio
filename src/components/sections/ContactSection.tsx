"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleMailtoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || "Recruiter"}`;
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      "",
      message.trim(),
    ].filter((line): line is string => line !== null);

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="bg-[#f8f9fc] py-20 dark:bg-[#0d0d12] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="card-elevated grid gap-10 rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-white/[0.1] dark:bg-[#111116] sm:p-10 lg:grid-cols-12">
            {/* Left column: Direct links */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  07 / Contact
                </span>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-100 sm:text-4xl">
                  Have an opportunity or an interesting problem to solve?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  I&apos;m actively looking for Software Engineering, Full-Stack Development,
                  AI/ML, and Data Science roles and internships. Reach out directly by email,
                  phone, or LinkedIn.
                </p>

                <div className="mt-7 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-[#f8f9fc] px-4 py-3 dark:border-white/[0.08] dark:bg-[#0b0b0f]">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-3 text-sm font-medium text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
                    >
                      <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      <span>{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={profile.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-[#f8f9fc] px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#0b0b0f] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{profile.phone}</span>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-[#f8f9fc] px-4 py-3 text-sm text-zinc-600 dark:border-white/[0.08] dark:bg-[#0b0b0f] dark:text-zinc-400">
                    <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeDownloadName}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white"
                >
                  <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            {/* Right column: Honest mailto composer */}
            <form
              onSubmit={handleMailtoSubmit}
              className="space-y-4 rounded-xl border border-zinc-200 bg-[#f8f9fc] p-5 dark:border-white/[0.08] dark:bg-[#0b0b0f] sm:p-6 lg:col-span-6"
            >
              <div>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                  Send a quick message
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  Composes a pre-filled email in your default mail client addressed to{" "}
                  <span className="font-mono text-zinc-800 dark:text-zinc-300">
                    {profile.email}
                  </span>
                  .
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#121218] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#121218] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Engineer / AI Role Opportunity"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#121218] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview timelines, or project questions..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#121218] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:border dark:border-indigo-400/35 dark:bg-indigo-500/20 dark:text-indigo-100 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500/30"
              >
                <Send className="h-4 w-4" />
                <span>Open in Email Client</span>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
