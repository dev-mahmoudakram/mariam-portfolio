import { profile } from "@/data/profile";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="gradient-logo inline-block -skew-x-6 font-display text-2xl font-bold tracking-tight sm:text-3xl"
        >
          {profile.identity.name}
        </a>
        <nav aria-label="Section navigation" className="hidden gap-6 font-mono text-xs uppercase tracking-wide text-ink-soft sm:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-brand-700">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${profile.identity.email}`}
          className="gradient-cta inline-flex min-h-11 items-center justify-center rounded-full px-5 font-mono text-xs uppercase tracking-wide text-white transition-opacity hover:opacity-90"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
