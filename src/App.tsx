import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Palette,
  Phone,
  Rocket,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { getProfile, sectionMotion, type ProfileData } from "@/data/profile";
import { labels } from "@/data/translations";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/contexts/locale-context";
import { useScrollMagic } from "@/hooks/use-scrollmagic";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.at(0))
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function TimelineItem({
  item,
  dir,
  presentLabel,
}: {
  item: ProfileData["experience"][number];
  dir: "ltr" | "rtl";
  presentLabel: string;
}) {
  return (
    <motion.li
      {...sectionMotion}
      data-scrollmagic="true"
      className="scrollmagic-element relative flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm backdrop-blur">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-card-foreground">
            {item.title}
          </h3>
          <p className="text-sm text-muted-foreground">{item.company}</p>
        </div>
        <span className="text-sm font-medium text-primary">
          {item.start} – {item.end === "present" ? presentLabel : item.end}
        </span>
      </div>
      <div
        className={cn(
          "flex flex-wrap gap-2",
          dir === "rtl" ? "justify-end" : "justify-start"
        )}
      >
        {item.tech.map((tech) => (
          <Badge key={tech} variant="secondary" className="rounded-full px-3 py-1 text-xs">
            {tech}
          </Badge>
        ))}
      </div>
      <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
        {item.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span className="mt-1 inline-block h-2 w-2 min-w-2 rounded-full bg-primary/70" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </motion.li>
  );
}

function ProjectCard({ project }: { project: ProfileData["projects"][number] }) {
  return (
    <motion.div {...sectionMotion} data-scrollmagic="true" className="scrollmagic-element">
      <Card className="group h-full border-border/60 bg-card/60 shadow-sm backdrop-blur transition hover:border-primary/40 hover:shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-4 text-lg">
            <span>{project.name}</span>
            <div className="flex gap-2">
              {project.links.map((link) => (
                <Button
                  key={link.href}
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  asChild
                >
                  <a href={link.href} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline" className="rounded-full px-3">
              {tech}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SkillsTabs({ profile, dir }: { profile: ProfileData; dir: "ltr" | "rtl" }) {
  const categories = Object.entries(profile.skills);

  return (
    <Tabs defaultValue={categories[0]?.[0]} dir={dir} className="w-full">
      <TabsList className="flex flex-wrap justify-start gap-2 bg-muted/50 p-1">
        {categories.map(([category]) => (
          <TabsTrigger
            key={category}
            value={category}
            className="rounded-full px-4 py-1 text-sm"
          >
            {category}
          </TabsTrigger>
        ))}
      </TabsList>
      {categories.map(([category, items]) => (
        <TabsContent key={category} value={category} className="mt-6">
          <motion.div
            layout
            className="scrollmagic-element flex flex-wrap gap-2"
            data-scrollmagic="true"
            {...sectionMotion}
          >
            {items.map((skill) => (
              <Badge key={skill} variant="secondary" className="rounded-full px-3 py-1">
                {skill}
              </Badge>
            ))}
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

function usePhoneCopyFeedback(text: string) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy phone number", error);
    }
  };

  return { copied, handleCopy };
}

function FloatingHeroIcons() {
  const items = [
    { Icon: Sparkles, className: "-left-6 top-12" },
    { Icon: Rocket, className: "right-10 top-0" },
    { Icon: Palette, className: "left-24 bottom-6" },
    { Icon: Code2, className: "right-0 bottom-8" },
    { Icon: Layers, className: "left-1/2 top-1/3" },
    { Icon: Globe, className: "-right-10 top-1/2" },
  ] as const;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
    >
      {items.map(({ Icon, className }, index) => (
        <motion.span
          key={className}
          className={cn(
            "absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-background/90 shadow-2xl shadow-primary/10 backdrop-blur",
            className
          )}
          animate={{
            y: [0, -12, 0, 12, 0],
            rotate: [0, 6, -4, 0],
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon className="h-6 w-6 text-primary" />
        </motion.span>
      ))}
    </div>
  );
}

function ContactCard({ profile, locale }: { profile: ProfileData; locale: "en" | "ar" }) {
  const { copied, handleCopy } = usePhoneCopyFeedback(profile.contact.phone);
  const t = labels[locale];

  return (
    <motion.div {...sectionMotion} data-scrollmagic="true" className="scrollmagic-element">
      <Card className="border-border/60 bg-card/60 shadow-sm backdrop-blur">
        <CardHeader className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14 border border-primary/40">
              <AvatarFallback className="bg-primary/10 text-primary">
                {initials(profile.meta.name)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <CardTitle className="text-xl font-semibold">
                {profile.meta.name}
              </CardTitle>
              <CardDescription>{profile.meta.role}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button asChild className="gap-2">
              <a href={profile.contact.portfolio} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                {t.actions.viewPortfolio}
              </a>
            </Button>
            <Button variant="outline" asChild className="gap-2">
              <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="h-4 w-4" />
                {t.actions.viewLinkedin}
              </a>
            </Button>
            <Button variant="outline" asChild className="gap-2">
              <a href={profile.contact.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
                {t.actions.viewGithub}
              </a>
            </Button>
          </div>
          <Separator className="bg-border/80" />
          <div className="grid gap-3 text-sm text-muted-foreground">
            <a
              className="flex items-center gap-2 transition hover:text-primary"
              href={`mailto:${profile.contact.email}`}
            >
              <Mail className="h-4 w-4" />
              {profile.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="flex w-fit items-center gap-2 text-left transition hover:text-primary"
            >
              <Phone className="h-4 w-4" />
              <span>{copied ? t.misc.phoneCopied : profile.contact.phone}</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function App() {
  const { locale, direction } = useLocale();
  const profile = useMemo(() => getProfile(locale), [locale]);
  const t = labels[locale];
  const { copied: footerCopied, handleCopy: handleFooterCopy } = usePhoneCopyFeedback(
    profile.contact.phone
  );
  useScrollMagic();

  useEffect(() => {
    document.title = `${profile.meta.name} · ${profile.meta.role}`;
  }, [profile.meta.name, profile.meta.role]);

  const summaryParagraphs = profile.summary.split(/\n+/);
  const introLabel = locale === "ar" ? "مرحبًا، أنا" : "Hi, I'm";

  const navItems = [
    { id: "experience", label: t.sections.experience },
    { id: "projects", label: t.sections.projects },
    { id: "skills", label: t.sections.skills },
    { id: "contact", label: t.sections.contact },
  ];

  return (
    <div className="min-h-screen bg-background/95 text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              {profile.meta.yearsOfExperience}+ yrs
            </div>
            <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  className="text-muted-foreground transition hover:text-primary"
                  href={`#${item.id}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main
        className={cn(
          "mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12",
          direction === "rtl" && "text-right"
        )}
      >
        <section
          className="relative grid gap-8 overflow-hidden md:grid-cols-[2fr,1fr]"
          data-scrollmagic="true"
        >
          <FloatingHeroIcons />
          <motion.div
            {...sectionMotion}
            data-scrollmagic="true"
            className="scrollmagic-element space-y-6"
          >
            <div className="space-y-3">
              <Badge className="rounded-full px-3 py-1 text-xs uppercase tracking-wide">
                {profile.meta.role}
              </Badge>
              <p
                className="text-sm font-medium uppercase tracking-[0.35em] text-primary/80"
                data-scrollmagic="text"
              >
                {introLabel} <span className="tracking-normal text-foreground">{profile.meta.name}</span>
              </p>
              <h1
                className="text-3xl font-bold leading-tight sm:text-4xl"
                data-scrollmagic="text"
              >
                {profile.hero.headline}
              </h1>
              <p
                className="max-w-2xl text-lg text-muted-foreground"
                data-scrollmagic="text"
              >
                {profile.hero.subheadline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="gap-2">
                <a href={profile.hero.cta.primary.href}>{profile.hero.cta.primary.label}</a>
              </Button>
              <Button variant="outline" asChild className="gap-2">
                <a href={profile.hero.cta.secondary.href} target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4" />
                  {profile.hero.cta.secondary.label}
                </a>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {profile.hero.stats.map((stat) => (
                <Card
                  key={stat.label}
                  data-scrollmagic="true"
                  className="scrollmagic-element border-border/60 bg-card/60 shadow-sm backdrop-blur"
                >
                  <CardContent className="space-y-1 p-4">
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
          <ContactCard profile={profile} locale={locale} />
        </section>

        <section id="summary" className="scrollmagic-element space-y-6" data-scrollmagic="true">
          <h2
            className="text-sm font-semibold uppercase tracking-wide text-primary"
            data-scrollmagic="text"
          >
            {t.sections.summary}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {summaryParagraphs.map((paragraph) => (
              <p key={paragraph} data-scrollmagic="text">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section id="experience" className="scrollmagic-element space-y-8" data-scrollmagic="true">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold" data-scrollmagic="text">
              {t.sections.experience}
            </h2>
            <Button variant="ghost" className="gap-2" asChild>
              <a href="/Green Black Simple Software Engineer CV.pdf" download>
                <ArrowDownToLine className="h-4 w-4" />
                {t.actions.downloadResume}
              </a>
            </Button>
          </div>
          <ul className="grid gap-6">
            <AnimatePresence mode="popLayout">
              {profile.experience.map((item) => (
                <TimelineItem
                  key={`${item.company}-${item.start}`}
                  dir={direction}
                  item={item}
                  presentLabel={t.misc.present}
                />
              ))}
            </AnimatePresence>
          </ul>
        </section>

        <section id="projects" className="scrollmagic-element space-y-8" data-scrollmagic="true">
          <h2 className="text-2xl font-semibold" data-scrollmagic="text">
            {t.sections.projects}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {profile.projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section id="skills" className="scrollmagic-element space-y-8" data-scrollmagic="true">
          <h2 className="text-2xl font-semibold" data-scrollmagic="text">
            {t.sections.skills}
          </h2>
          <SkillsTabs profile={profile} dir={direction} />
        </section>

        <section id="education" className="scrollmagic-element space-y-6" data-scrollmagic="true">
          <h2 className="text-2xl font-semibold" data-scrollmagic="text">
            {t.sections.education}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {profile.education.map((item) => (
              <motion.div
                key={item.title}
                {...sectionMotion}
                data-scrollmagic="true"
                className="scrollmagic-element"
              >
                <Card className="border-border/60 bg-card/60 shadow-sm backdrop-blur">
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription>
                      {item.institution} · {item.location}
                    </CardDescription>
                    <p className="text-xs text-muted-foreground">
                      {item.start} – {item.end}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.details}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="volunteer" className="scrollmagic-element space-y-6" data-scrollmagic="true">
          <h2 className="text-2xl font-semibold" data-scrollmagic="text">
            {t.sections.volunteer}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {profile.volunteer.map((item) => (
              <motion.div
                key={item.role}
                {...sectionMotion}
                data-scrollmagic="true"
                className="scrollmagic-element"
              >
                <Card className="border-border/60 bg-card/60 shadow-sm backdrop-blur">
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-lg">{item.role}</CardTitle>
                    <CardDescription>{item.organization}</CardDescription>
                    <p className="text-xs text-muted-foreground">
                      {item.start} – {item.end === "present" ? t.misc.present : item.end}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="scrollmagic-element space-y-6" data-scrollmagic="true">
          <h2 className="text-2xl font-semibold" data-scrollmagic="text">
            {t.sections.contact}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="gap-2">
              <a href={`mailto:${profile.contact.email}`}>
                <Mail className="h-4 w-4" />
                {t.actions.emailMe}
              </a>
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleFooterCopy}>
              <Phone className="h-4 w-4" />
              {footerCopied
                ? t.misc.phoneCopied
                : `${t.actions.copyPhone} (${profile.contact.phone})`}
            </Button>
          </div>
        </section>
      </main>
      <footer className="border-t border-border/60 bg-background/80 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.meta.name}. {" "}
        Crafted with React, shadcn/ui, Tailwind CSS, and Framer Motion.
      </footer>
    </div>
  );
}
