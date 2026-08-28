import { profile } from "@/data/profile";
import { Reveal } from "./motion/Reveal";

export function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Reveal>
        <h2 className="font-display text-sm font-bold uppercase tracking-widest text-brand-800">Selected Work</h2>
        <p className="mt-2 max-w-xl text-ink-soft">{"Brands she's created and coordinated content for."}</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {profile.selectedWork.map((item) => (
            <article key={item.brand} className="rounded-2xl border border-line bg-surface-raised p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink">{item.brand}</h3>
                <span className="font-mono text-[0.6875rem] uppercase tracking-wide text-brand-800">{item.category}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs uppercase tracking-wide text-ink-soft">
          Also worked with: <span className="normal-case tracking-normal text-ink">{profile.alsoWorkedWith.join(", ")}</span>
        </p>
      </Reveal>
    </section>
  );
}
