import { profile } from "@/data/profile";
import { Reveal } from "./motion/Reveal";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Reveal>
        <h2 className="font-display text-sm font-bold uppercase tracking-widest text-brand-800">Skills</h2>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {profile.skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">{group.label}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
