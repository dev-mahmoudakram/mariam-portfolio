"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/data/profile";

const NAME_WORDS = profile.identity.name.split(" ");

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>("[data-hero-word]");
        const ctaButtons = gsap.utils.toArray<HTMLElement>("[data-hero-cta]");

        gsap.set(["[data-hero-kicker]", "[data-hero-title]", "[data-hero-subtitle]", "[data-hero-location]"], {
          opacity: 0,
          y: 16,
        });
        gsap.set(words, { opacity: 0, y: 36, rotateX: -35, transformOrigin: "50% 100% -20" });
        gsap.set(ctaButtons, { opacity: 0, y: 12 });
        if (glowRef.current) gsap.set(glowRef.current, { opacity: 0 });
        if (imageRef.current) gsap.set(imageRef.current, { opacity: 0, x: 32, scale: 0.96 });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.to(glowRef.current, { opacity: 1, duration: 1.2, ease: "power1.out" }, 0)
          .to(imageRef.current, { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: "power3.out" }, 0.15)
          .to("[data-hero-kicker]", { opacity: 1, y: 0, duration: 0.5 }, 0.1)
          .to(words, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.1, ease: "expo.out" }, 0.25)
          .to("[data-hero-title]", { opacity: 1, y: 0, duration: 0.5 }, "-=0.35")
          .to("[data-hero-subtitle]", { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
          .to(ctaButtons, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, "-=0.25")
          .to("[data-hero-location]", { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");

        gsap.to(glowRef.current, {
          x: 24,
          y: -16,
          duration: 9,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section id="top" ref={rootRef} className="relative flex min-h-dvh items-start overflow-hidden md:items-center">
      <div ref={glowRef} aria-hidden className="gradient-hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-4xl items-center gap-12 px-6 pt-12 pb-16 md:grid-cols-[1.3fr_1fr] md:gap-10 md:py-24">
        <div>
          <p data-hero-kicker className="font-mono text-xs uppercase tracking-widest text-brand-800">
            {profile.hero.kicker}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw+1rem,4.75rem)] font-bold leading-[0.95] tracking-tight text-ink [perspective:800px]">
            {NAME_WORDS.map((word) => (
              <span key={word} data-hero-word className="mr-4 inline-block last:mr-0">
                {word}
              </span>
            ))}
          </h1>

          <p data-hero-title className="gradient-text mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {profile.identity.title}
          </p>

          <p data-hero-subtitle className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {profile.hero.positioning}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              data-hero-cta
              href={`mailto:${profile.identity.email}`}
              className="gradient-cta inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03]"
            >
              Get in touch
            </a>
            <a
              data-hero-cta
              href="#experience"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-brand-600 hover:text-brand-700"
            >
              See the work
            </a>
          </div>

          <p data-hero-location className="mt-6 font-mono text-xs uppercase tracking-wide text-ink-soft">
            {profile.identity.location}
          </p>
        </div>

        <div ref={imageRef} className="relative mx-auto w-full max-w-[280px] md:max-w-none">
          <div
            aria-hidden
            className="absolute -inset-10 rounded-full bg-linear-to-br from-brand-200 to-brand-500 opacity-50 blur-3xl"
          />
          <div className="relative aspect-[456/547] w-full">
            <Image
              src="/mariam.png"
              alt="Portrait of Mariam Basel"
              fill
              priority
              sizes="(min-width: 768px) 360px, 70vw"
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
