import { profile } from "@/data/profile";
import { Reveal } from "./motion/Reveal";

export function Contact() {
  return (
    <footer id="contact" className="gradient-band text-white">
      <div className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
        <Reveal>
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-white">Contact</h2>
          <p className="mt-4 max-w-xl text-xl leading-relaxed sm:text-2xl">
            Working on an account and need someone to keep the client, the creative team, and the calendar in sync?
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.identity.email}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-brand-900 transition-transform duration-200 hover:scale-[1.03]"
            >
              {profile.identity.email}
            </a>
            <a
              href={`tel:${profile.identity.phone}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 text-sm font-medium text-white transition-colors hover:border-white/70"
            >
              {profile.identity.phone}
            </a>
          </div>

          <p className="mt-12 font-mono text-xs uppercase tracking-wide text-white">
            {profile.identity.name} · {profile.identity.location}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
