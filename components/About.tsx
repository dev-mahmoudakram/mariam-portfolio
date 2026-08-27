import { profile } from "@/data/profile";
import { Reveal } from "./motion/Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <Reveal>
        <h2 className="font-display text-sm font-bold uppercase tracking-widest text-brand-800">About</h2>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink sm:text-2xl">{profile.summary}</p>
      </Reveal>
    </section>
  );
}
