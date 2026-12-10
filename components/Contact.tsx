"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { SplitText } from "@/components/SplitText";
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
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-4xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
            07 // Start a Collaboration
          </p>
          <SplitText
            text={"HAVE A STORY\nTO TELL?"}
            as="h2"
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.92] tracking-tight text-white"
          />
          <p className="mt-5 text-lg sm:text-xl text-[#999999]">
            Let&apos;s turn your vision into something unforgettable.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Direct Channels & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: CINEMA_EASE }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <div className="border border-white/12 bg-[#111111] p-5 transition-colors hover:border-[#C6FF00]/50">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                  Direct Studio Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold text-white hover:text-[#C6FF00]"
                  >
                    <Mail className="h-5 w-5 text-[#C6FF00]" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#080808] text-[#999999] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#C6FF00]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <a
                href={SITE_CONFIG.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/12 bg-[#111111] p-5 transition-colors hover:border-[#C6FF00]/50"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                    WhatsApp Production Desk
                  </span>
                  <p className="mt-2 flex items-center gap-2.5 font-display text-lg font-bold text-white group-hover:text-[#C6FF00]">
                    <MessageCircle className="h-5 w-5 text-[#C6FF00]" />
                    <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#999999] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6FF00]" />
              </a>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[#999999]">
                Connect Across Platforms
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SITE_CONFIG.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-white/12 bg-[#111111] px-4 py-3.5 transition-colors hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808]"
                  >
                    <div>
                      <p className="font-display text-sm font-bold uppercase">
                        {social.label}
                      </p>
                      <p className="font-mono text-[10px] text-[#999999] group-hover:text-[#080808]/80">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: CINEMA_EASE }}
            className="lg:col-span-7"
          >
            <div className="border border-white/12 bg-[#111111] p-6 sm:p-10">
              {submitted ? (
                <div className="flex min-h-[360px] flex-col items-start justify-center space-y-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C6FF00] text-[#080808]">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                    Brief Received.
                  </h3>
                  <p className="max-w-lg text-base leading-relaxed text-[#999999]">
                    Thanks, <span className="text-white">{name}</span>. Your{" "}
                    <span className="text-[#C6FF00]">{projectType}</span> inquiry is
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
                    className="border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-white hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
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
                        className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#C6FF00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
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
                        className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#C6FF00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white focus:border-[#C6FF00] focus:outline-none"
                    >
                      {projectOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value="Full Post-Production Retainer">
                        Full Post-Production Retainer
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]"
                    >
                      Project Brief &amp; Timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the film, target runtime, references, and delivery window..."
                      className="w-full resize-none border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#C6FF00] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999999]">
                      Response within 24 hrs
                    </span>

                    <MagneticButton
                      type="submit"
                      cursorText="SEND"
                      className="bg-[#C6FF00] px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#080808] hover:bg-white"
                    >
                      <span>Send Inquiry</span>
                      <Send className="h-4 w-4" />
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
