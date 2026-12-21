"use client";

import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  whisper?: string;
  description?: string;
  aside?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  whisper,
  description,
  aside,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {eyebrow}
          </span>
          {whisper ? (
            <span className="font-script text-xl leading-none text-[var(--text-muted)]">
              {whisper}
            </span>
          ) : null}
        </div>
        <h2
          className="mt-2 font-serif font-normal leading-[0.94] tracking-[-0.025em] text-[var(--text)]"
          style={{ fontSize: "clamp(2.6rem, 6vw, 4.75rem)" }}
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-[1.65] text-[var(--text-body)] sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
