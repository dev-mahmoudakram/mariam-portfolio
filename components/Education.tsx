import { profile } from "@/data/profile";
import { Reveal } from "./motion/Reveal";

export function Education() {
  const { degree, institution, grade, course } = profile.education;

  return (
    <section id="education" className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Reveal>
        <h2 className="font-display text-sm font-bold uppercase tracking-widest text-brand-800">Education</h2>

        <div className="mt-6 rounded-2xl border border-line bg-surface-raised p-6">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink">{degree}</h3>
          <p className="mt-1 text-ink-soft">
            {institution} · Grade: {grade}
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-brand-700">Coursework</p>
          <p className="mt-1 text-ink">{course}</p>
        </div>
      </Reveal>
    </section>
  );
}
