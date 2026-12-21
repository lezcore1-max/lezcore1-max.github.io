import { ENGINEERING_APPROACH } from "@/data/skills";
import { Reveal, SectionHeading } from "./section-heading";

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="section-grid border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Principles"
          whisper="how I work"
          title="Approach"
          description="Recurring habits across evaluation harnesses, distillation pipelines, RAG systems, and recommenders."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ENGINEERING_APPROACH.map((card, i) => (
            <Reveal key={card.index} delay={i * 0.05}>
              <div className="panel flex h-full flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    NOTE {card.index}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl leading-[1.05] tracking-tight text-[var(--text)]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[var(--text-body)]">
                    {card.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                  {card.evidence}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
