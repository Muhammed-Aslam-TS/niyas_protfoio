"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { MagneticButton } from "@/components/MagneticButton";
import { CINEMA_EASE } from "@/lib/animations";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Commercial Films");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const projectOptions = PROJECT_CATEGORIES.filter((c) => c !== "All");

  return (
    <section
      id="contact"
      className="relative bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label="Let's Roll"
          fileLeft="BRIEF_2026.PDF"
          fileRight="FINAL_EXPORT.MP4"
          title={"HAVE A STORY\nTO TELL?"}
          description="Let's turn your vision into something unforgettable."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Direct Channels & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: CINEMA_EASE }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#13161C] p-5 sm:p-6 transition-colors duration-300 hover:border-[#9999FF]/45">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]">
                  Direct Studio Email
                </span>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex items-center gap-2.5 font-display text-sm sm:text-base font-semibold text-white transition-colors hover:text-[#9999FF]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#9999FF]" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0B0D10] text-[#999999] transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#9999FF]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <a
                href={SITE_CONFIG.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#13161C] p-5 sm:p-6 transition-colors duration-300 hover:border-[#9999FF]/45"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]">
                    WhatsApp Production Desk
                  </span>
                  <p className="mt-2.5 flex items-center gap-2.5 font-display text-sm sm:text-base font-semibold text-white transition-colors group-hover:text-[#9999FF]">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#9999FF]" />
                    <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0B0D10] text-[#999999] transition-all duration-300 group-hover:border-[#9999FF] group-hover:bg-[#9999FF] group-hover:text-[#0B0D10]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#13161C] p-5 sm:p-6">
              <h3 className="mb-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]">
                Connect Across Platforms
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SITE_CONFIG.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0B0D10]/70 px-4 py-3.5 transition-all duration-300 hover:border-[#9999FF] hover:bg-[#9999FF] hover:text-[#0B0D10]"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold">
                        {social.label}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#999999] transition-colors group-hover:text-[#0B0D10]/80">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Rounded Videofolio Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: CINEMA_EASE }}
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#13161C] p-6 sm:p-8 lg:p-9">
              {submitted ? (
                <div className="flex min-h-[360px] flex-1 flex-col items-start justify-center space-y-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9999FF] text-[#0B0D10]">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Brief Received.
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-[#999999]">
                    Thanks, <span className="text-white">{name}</span>. Your{" "}
                    <span className="text-[#9999FF]">{projectType}</span> inquiry is
                    queued in the studio pipeline. Expect a response within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="rounded-full border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between space-y-5">
                  <div className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Mercer"
                          className="w-full rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-all duration-200 focus:border-[#9999FF] focus:outline-none focus:ring-2 focus:ring-[#9999FF]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@studio.com"
                          className="w-full rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-all duration-200 focus:border-[#9999FF] focus:outline-none focus:ring-2 focus:ring-[#9999FF]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]"
                      >
                        Project Type
                      </label>
                      <div className="relative">
                        <select
                          id="contact-type"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-3 pr-10 text-sm text-white transition-all duration-200 focus:border-[#9999FF] focus:outline-none focus:ring-2 focus:ring-[#9999FF]/20"
                        >
                          {projectOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#0B0D10] text-white">
                              {opt}
                            </option>
                          ))}
                          <option value="Full Post-Production Retainer" className="bg-[#0B0D10] text-white">
                            Full Post-Production Retainer
                          </option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]"
                      >
                        Project Brief &amp; Timeline *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the film, target runtime, references, and delivery window..."
                        className="w-full resize-none rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-all duration-200 focus:border-[#9999FF] focus:outline-none focus:ring-2 focus:ring-[#9999FF]/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9999FF]" />
                      Response within 24 hrs
                    </span>

                    <MagneticButton
                      type="submit"
                      cursorText="SEND"
                      className="rounded-full bg-[#9999FF] px-7 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0B0D10] hover:bg-white"
                    >
                      <span>Start Creating</span>
                      <Send className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
