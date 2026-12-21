"use client";

import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { FORMSPREE_FORM_ID, PROFILE } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SectionHeading } from "./section-heading";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    if (!FORMSPREE_FORM_ID) {
      setStatus("unconfigured");
      setFeedback(
        `Formspree endpoint ID is not configured yet (TODO in src/data/profile.ts). Please email ${PROFILE.email} directly.`
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _gotcha: honeypot,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setFeedback("Thanks — your message has been sent.");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(
          `Could not send right now. Please email ${PROFILE.email} directly.`
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. Please email ${PROFILE.email} directly.`
      );
    }
  }

  return (
    <section id="contact" className="bg-[var(--bg)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 / Contact"
          whisper="say hello"
          title="Correspondence"
          description="Open to AI/ML engineering roles, research engineering internships, and collaborations on evaluation, distillation, and RAG systems."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {[
              {
                href: `mailto:${PROFILE.email}`,
                label: "Email",
                value: PROFILE.email,
                icon: <Mail className="h-4 w-4 text-[var(--text)]" aria-hidden="true" />,
                external: false,
              },
              {
                href: PROFILE.phoneHref,
                label: "Phone",
                value: PROFILE.phone,
                icon: <Phone className="h-4 w-4 text-[var(--text)]" aria-hidden="true" />,
                external: false,
              },
              {
                href: PROFILE.githubUrl,
                label: "GitHub",
                value: `github.com/${PROFILE.githubUsername}`,
                icon: <GitHubIcon className="h-4 w-4 text-[var(--text-body)]" />,
                external: true,
              },
              {
                href: PROFILE.linkedinUrl,
                label: "LinkedIn",
                value: "vansh-sharma-b97aa2319",
                icon: <LinkedInIcon className="h-4 w-4 text-[var(--text-body)]" />,
                external: true,
              },
              {
                href: PROFILE.leetcodeUrl,
                label: "LeetCode",
                value: `leetcode.com/u/${PROFILE.leetcodeUsername}`,
                icon: <Code2 className="h-4 w-4 text-[var(--text-body)]" aria-hidden="true" />,
                external: true,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="panel flex items-center justify-between p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[var(--text)] sm:text-sm">
                      {item.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="panel-featured p-6 sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-3xl leading-none tracking-tight text-[var(--text)]">
                Send a note
              </h3>
              {!FORMSPREE_FORM_ID ? (
                <span className="rounded-lg border border-dashed border-[var(--border-strong)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text)]">
                  Formspree ID: TODO
                </span>
              ) : null}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Leave this field empty</label>
                <input
                  id="contact-company"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Role, project, or question..."
                  className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--text)] bg-[var(--text)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition-opacity hover:opacity-85 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {status === "submitting" ? "Sending..." : "Send message"}
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Honeypot protected
                </span>
              </div>

              {feedback ? (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                    status === "success"
                      ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                      : "border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)]"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="leading-relaxed">{feedback}</span>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
