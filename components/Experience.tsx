"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { StatusChip } from "./StatusChip";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (railRef.current) {
          gsap.set(railRef.current, { scaleY: 0, transformOrigin: "top" });
          gsap.to(railRef.current, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          });
        }

        const cards = gsap.utils.toArray<HTMLElement>("[data-experience-card]");
        gsap.set(cards, { opacity: 0, y: 32 });
        cards.forEach((card) => {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section id="experience" ref={sectionRef} className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <h2 className="font-display text-sm font-bold uppercase tracking-widest text-brand-800">Experience</h2>
      <p className="mt-2 max-w-xl text-ink-soft">
        Read like a production board — each role scheduled, tagged, and worked through to publish.
      </p>

      <div ref={trackRef} className="relative mt-10 space-y-6 pl-6 sm:pl-10">
        <div className="absolute top-0 left-0 h-full border-l-2 border-dashed border-line" aria-hidden />
        <div ref={railRef} className="gradient-rail absolute top-0 left-0 h-full w-0.5 rounded-full" aria-hidden />

        {profile.experience.map((entry) => (
          <article
            key={`${entry.org}-${entry.dateRange}`}
            data-experience-card
            className="relative rounded-2xl border border-line bg-surface-raised p-5 shadow-sm sm:p-6"
          >
            <span
              aria-hidden
              className="absolute top-7 -left-[calc(1.5rem+6px)] size-3 rounded-full bg-brand-600 ring-4 ring-canvas sm:-left-[calc(2.5rem+6px)]"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{entry.role}</h3>
              <span className="font-mono text-xs uppercase tracking-wide text-brand-800">{entry.dateRange}</span>
            </div>

            <p className="mt-1 text-sm font-medium text-ink-soft">
              {entry.org}
              {entry.engagement === "freelance" ? " · Freelance" : ""}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <StatusChip key={tag} label={tag} />
              ))}
            </div>

            {entry.accounts && (
              <p className="mt-4 text-xs uppercase tracking-wide text-ink-soft">
                Accounts:{" "}
                <span className="normal-case tracking-normal text-ink">{entry.accounts.join(", ")}</span>
              </p>
            )}

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft sm:text-base">
              {entry.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" />
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
