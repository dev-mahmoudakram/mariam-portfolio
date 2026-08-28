export type EngagementType = "agency" | "freelance";

export interface ExperienceEntry {
  role: string;
  org: string;
  dateRange: string;
  engagement: EngagementType;
  tags: string[];
  accounts?: string[];
  bullets: string[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface WorkEntry {
  brand: string;
  category: string;
  description: string;
}

export const profile = {
  identity: {
    name: "Mariam Basel",
    title: "Account Manager",
    location: "Nasr City, Cairo, Egypt",
    email: "mariiambasill@gmail.com",
    phone: "01109167075",
  },

  hero: {
    kicker: "Account Manager — Creative & Social Media Agencies",
    positioning:
      "I keep the line between clients and creative teams moving — comms, follow-ups, and delivery, on schedule.",
  },

  summary:
    "I'm an Account Manager with experience managing client accounts, communicating with clients, and coordinating with marketing and creative teams. I'm passionate about digital marketing and AI — always eager to learn, grow, and deliver the best results.",

  experience: [
    {
      role: "Account Manager",
      org: "Thoughts Studio Agency",
      dateRange: "Apr 2026 – Aug 2026",
      engagement: "agency",
      tags: ["Client-facing", "Content", "Production"],
      accounts: ["Zaynara", "District Co-Working Space", "Wiser Contracting Company", "Spider Bees"],
      bullets: [
        "Handled client communication end-to-end",
        "Followed up with the marketing team",
        "Published posts",
        "Followed up on designs & reels",
        "Attended photoshoots",
      ],
    },
    {
      role: "Account Manager",
      org: "Mindlytics",
      dateRange: "2026",
      engagement: "freelance",
      tags: ["Client-facing", "Production"],
      bullets: [
        "Followed up with the team, including moderators, content creators, and graphic designers",
        "Attended shooting days and followed up on ads",
      ],
    },
    {
      role: "Content Creator",
      org: "Compactsoft Software Solutions",
      dateRange: "2024 – 2025",
      engagement: "agency",
      tags: ["Content", "Community"],
      bullets: [
        "Planned, created, published, and shared original content (text and images)",
        "Moderated communities across Facebook, Instagram, and similar platforms",
      ],
    },
  ] satisfies ExperienceEntry[],

  selectedWork: [
    {
      brand: "Zain",
      category: "Café Opening Campaign",
      description:
        "Wrote the launch content plan for a new coffee shop in Muqattam — a teaser post, a 6-second sound-led video concept, and the tagline that carried the opening.",
    },
    {
      brand: "ATA",
      category: "Rebranding",
      description: "Content, brand communication, and social media work supporting a home-appliance rebrand.",
    },
    {
      brand: "Zaynara",
      category: "Social Media",
      description: "Recipe-led Instagram content for a natural olive oil brand.",
    },
    {
      brand: "CompactSoft",
      category: "Social Media",
      description: "Arabic social content explaining an ERP system to small and mid-sized businesses.",
    },
    {
      brand: "Holmes Burgers",
      category: "Social Media",
      description: "Fast-food social content and delivery promotion.",
    },
    {
      brand: "Waves Audio",
      category: "Social Media",
      description: "Content coverage for an audio brand's studio sessions and live shoots.",
    },
  ] satisfies WorkEntry[],

  alsoWorkedWith: ["EduKido", "EK Store"],

  skillGroups: [
    {
      label: "Client & Account",
      skills: ["Account Management", "Client Relationship Management", "Relationship Building", "Negotiation"],
    },
    {
      label: "Delivery",
      skills: ["Project Management", "Communication"],
    },
  ] satisfies SkillGroup[],

  education: {
    degree: "Bachelor's in Business Administration",
    institution: "Modern Academy",
    grade: "Good",
    course: "Digital Marketing — with Adham Hossam",
  },
};

export type Profile = typeof profile;
