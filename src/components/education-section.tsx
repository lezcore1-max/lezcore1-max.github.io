import { PROFILE } from "@/data/profile";
import { SectionHeading } from "./section-heading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="section-grid border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="06 / Background" title="Education" />

        <div className="panel overflow-hidden">
          <ol className="divide-y divide-[var(--border)]">
            {PROFILE.education.map((entry, idx) => (
              <li
                key={entry.institution}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-baseline sm:px-6"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-1 font-serif text-3xl leading-tight tracking-tight text-[var(--text)]">
                    {idx === 0
                      ? "IIT Roorkee, B.Tech"
                      : `${entry.program} · ${entry.institution}`}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-body)]">
                    {idx === 0
                      ? "Indian Institute of Technology, Roorkee"
                      : entry.location}
                  </p>
                </div>
                <span className="font-serif text-2xl tabular-nums text-[var(--text)]">
                  {entry.year}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
