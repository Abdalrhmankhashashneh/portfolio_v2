import type { MotionProps } from "framer-motion";
import arContent from "@/content/ar.json";
import enContent from "@/content/en.json";

export type Locale = "en" | "ar";

export interface ContactInfo {
  email: string;
  phone: string;
  alternatePhone?: string;
  linkedin: string;
  portfolio: string;
  github: string;
}

export interface CareerHighlight {
  title: string;
  company: string;
  start: string;
  end: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export interface ProjectInfo {
  name: string;
  description: string;
  tech: string[];
  links: Array<{ label: string; href: string }>;
}

export interface EducationInfo {
  title: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  details: string;
}

export interface VolunteerInfo {
  role: string;
  organization: string;
  start: string;
  end: string;
  description: string;
}

export interface HeroStat {
  label: string;
  value: string | number;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  cta: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  stats: HeroStat[];
}

export interface ProfileData {
  meta: {
    name: string;
    role: string;
    location: string;
    yearsOfExperience: number;
    languages: string[];
  };
  hero: HeroContent;
  summary: string;
  contact: ContactInfo;
  experience: CareerHighlight[];
  projects: ProjectInfo[];
  skills: Record<string, string[]>;
  education: EducationInfo[];
  volunteer: VolunteerInfo[];
}

const DATA: Record<Locale, ProfileData> = {
  en: enContent as ProfileData,
  ar: arContent as ProfileData,
};

export const supportedLocales: Locale[] = ["en", "ar"];

export function getProfile(locale: Locale): ProfileData {
  return DATA[locale];
}

export const sectionMotion: MotionProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.21, 0.84, 0.52, 0.99] },
};
