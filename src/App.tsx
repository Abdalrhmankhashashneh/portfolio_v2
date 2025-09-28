import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  Briefcase,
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
  Settings,
  Sparkles,
  Star,
  Trophy,
  Users,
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
import { useTheme, type Theme } from "@/contexts/theme-context";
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

const TECHNOLOGY_COLORS = [
  "#61DAFB", // React
  "#FF2D20", // Laravel
  "#38BDF8", // Tailwind
  "#F7DF1E", // JavaScript
  "#9333EA", // Framer / design accent
  "#0EA5E9", // Azure-ish
  "#06B6D4", // Next-gen cyan
];

function FloatingHeroIcons({ tone }: { tone: Theme }) {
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
          style={
            tone === "colorful"
              ? {
                  borderColor: TECHNOLOGY_COLORS[index % TECHNOLOGY_COLORS.length] + "40",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 100%)",
                  boxShadow: `0 18px 38px ${TECHNOLOGY_COLORS[index % TECHNOLOGY_COLORS.length]}30`,
                }
              : undefined
          }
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
          <Icon
            className="h-6 w-6"
            style={{
              color:
                tone === "colorful"
                  ? TECHNOLOGY_COLORS[index % TECHNOLOGY_COLORS.length]
                  : "var(--color-primary)",
            }}
          />
        </motion.span>
      ))}
    </div>
  );
}

function BinaryRain({ active, tone }: { active: boolean; tone: Theme }) {
  const streams = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        left: `${(index / 18) * 100}%`,
        delay: index * 0.32,
        duration: 7 + (index % 5),
        color: TECHNOLOGY_COLORS[index % TECHNOLOGY_COLORS.length],
        opacity: 0.25 + ((index % 4) * 0.15),
      })),
    []
  );

  if (!active) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {streams.map((stream) => (
        <motion.span
          key={stream.left}
          className="binary-stream absolute font-mono text-[0.65rem] uppercase"
          style={{
            left: stream.left,
            color: tone === "colorful" ? stream.color : "var(--color-primary)",
            opacity: Math.min(stream.opacity, 0.85),
          }}
          initial={{ y: "-120%" }}
          animate={{ y: "120%" }}
          transition={{
            duration: stream.duration,
            repeat: Infinity,
            ease: "linear",
            delay: stream.delay,
          }}
        >
          010110100101
        </motion.span>
      ))}
    </div>
  );
}

function CareerJourney({ locale, theme }: { locale: "en" | "ar"; theme: Theme }) {
  const [activeStage, setActiveStage] = useState<number>(-1);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const journeyStages = [
    {
      id: "aspiring",
      icon: Settings,
      title: locale === "ar" ? "مطور طموح" : "Aspiring Developer",
      subtitle: locale === "ar" ? "متحمس للتعلم والمساهمة" : "Eager to learn and contribute",
      description: locale === "ar" ? "بداية الرحلة في عالم البرمجة مع شغف كبير للتعلم" : "The beginning of my coding journey with a passion for learning",
      color: "#64748b",
      year: "2017-2021",
      skills: ["HTML", "CSS", "JavaScript", "Problem Solving"],
    },
    {
      id: "early",
      icon: Code2,
      title: locale === "ar" ? "خبرة مبكرة" : "Early Experience",
      subtitle: locale === "ar" ? "العمل الحر والأدوار الأولية" : "Freelance and initial roles",
      description: locale === "ar" ? "أولى الخطوات في العمل الفعلي وبناء المشاريع" : "First steps in real work and building projects",
      color: "#10b981",
      year: "2021-2022",
      skills: ["React", "PHP", "MySQL", "Client Work"],
    },
    {
      id: "fullstack",
      icon: Layers,
      title: locale === "ar" ? "أدوار كاملة المكدس" : "Full-Stack Roles",
      subtitle: locale === "ar" ? "تطوير تطبيقات الويب" : "Developing web applications",
      description: locale === "ar" ? "إتقان تطوير التطبيقات من الواجهة إلى قاعدة البيانات" : "Mastering full-stack development from frontend to database",
      color: "#f59e0b",
      year: "2022-2023",
      skills: ["Laravel", "React", "APIs", "Team Work"],
    },
    {
      id: "beyond",
      icon: Rocket,
      title: locale === "ar" ? "Beyond Tech" : "Beyond Tech",
      subtitle: locale === "ar" ? "منصة التجارة الإلكترونية" : "E-commerce platform development",
      description: locale === "ar" ? "قيادة تطوير منصات تجارية متقدمة وحلول مبتكرة" : "Leading advanced e-commerce platforms and innovative solutions",
      color: "#8b5cf6",
      year: "2023-Present",
      skills: ["Next.js", "E-commerce", "Leadership", "Innovation"],
    },
    {
      id: "skilled",
      icon: Trophy,
      title: locale === "ar" ? "محترف ماهر" : "Skilled Professional",
      subtitle: locale === "ar" ? "جاهز للتأثير المهني" : "Ready for career impact",
      description: locale === "ar" ? "مستعد لتحديات أكبر وإحداث تأثير إيجابي" : "Ready for bigger challenges and making positive impact",
      color: "#f97316",
      year: "Future",
      skills: ["Architecture", "Mentoring", "Strategy", "Impact"],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const progress = scrollY / (documentHeight - windowHeight);
      setScrollProgress(Math.min(Math.max(progress, 0), 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Floating Particles */}
      {theme === "colorful" && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: `linear-gradient(45deg, ${journeyStages[i % journeyStages.length]?.color}40, ${journeyStages[(i + 1) % journeyStages.length]?.color}60)`,
                left: `${10 + (i * 8) % 80}%`,
                top: `${20 + (i * 13) % 60}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        {...sectionMotion}
        className="mb-16 text-center relative z-10"
        data-scrollmagic="text"
      >
        <motion.div
          className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          whileInView={{ scale: [0.9, 1.05, 1], opacity: [0, 1, 1] }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium text-primary">
            {locale === "ar" ? "المسيرة المهنية" : "Career Timeline"}
          </span>
        </motion.div>
        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
          {locale === "ar" ? "رحلة مسيرتي المهنية" : "Abdalrahman's Career Journey"}
        </h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
          {locale === "ar"
            ? "من مطور طموح إلى محترف ماهر - رحلة مليئة بالتعلم والنمو والإنجازات المتواصلة"
            : "From aspiring developer to skilled professional - a journey filled with continuous learning, growth, and achievements"}
        </p>
      </motion.div>

      <div className="relative max-w-6xl mx-auto">
        {/* Animated Progress Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 transform -translate-x-1/2 hidden lg:block z-10">
          <div className="w-full h-full bg-gradient-to-b from-muted via-muted-foreground/20 to-muted rounded-full" />
          <motion.div
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary/80 to-primary rounded-full origin-top"
            style={{
              scaleY: scrollProgress * 2.5,
              background: theme === "colorful" 
                ? `linear-gradient(to bottom, ${journeyStages[0]?.color}, ${journeyStages[2]?.color}, ${journeyStages[4]?.color})`
                : undefined
            }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
          />
        </div>

        <div className="space-y-24">
          {journeyStages.map((stage, index) => (
            <motion.div
              key={stage.id}
              className="relative flex items-center justify-center min-h-[200px]"
              onViewportEnter={() => setActiveStage(index)}
              onViewportLeave={() => setActiveStage(-1)}
              initial={{ opacity: 0 }}
              whileInView={{
                opacity: 1,
                transition: {
                  duration: 0.8,
                  ease: [0.21, 0.84, 0.52, 0.99],
                },
              }}
              viewport={{ amount: 0.3, once: false }}
            >
              {/* Enhanced Stage Card */}
              <motion.div
                className={cn(
                  "absolute max-w-sm w-full group",
                  index % 2 === 0 
                    ? "right-1/2 pr-16 text-right" 
                    : "left-1/2 pl-16 text-left",
                  "lg:block hidden"
                )}
                initial={{ 
                  opacity: 0, 
                  x: 0, // Start from center
                  scale: 0.3,
                  rotateY: 0
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  rotateY: index % 2 === 0 ? -3 : 3,
                  transition: {
                    duration: 1.2,
                    delay: 0.3,
                    type: "spring",
                    stiffness: 80,
                    damping: 12
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  rotateY: index % 2 === 0 ? -6 : 6,
                  transition: { duration: 0.4, type: "spring", stiffness: 300 }
                }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card
                  className="border-border/40 bg-card/90 backdrop-blur-xl shadow-2xl transition-all duration-700 group-hover:shadow-3xl overflow-hidden relative"
                  style={{
                    borderColor: theme === "colorful" ? stage.color + "60" : undefined,
                    boxShadow: theme === "colorful"
                      ? `0 25px 50px ${stage.color}25, 0 0 0 1px ${stage.color}20`
                      : undefined,
                  }}
                >
                  {/* Card Glow Effect */}
                  {theme === "colorful" && (
                    <div 
                      className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${stage.color}40 0%, transparent 50%)`
                      }}
                    />
                  )}
                  
                  <CardHeader className="pb-4 relative z-10">
                    <div className={cn(
                      "flex items-center gap-4 mb-4",
                      index % 2 === 0 ? "justify-center lg:justify-end" : "justify-center lg:justify-start"
                    )}>
                      <motion.div
                        className="relative p-3 rounded-2xl bg-primary/10 group-hover:scale-110 transition-transform duration-300"
                        style={{
                          backgroundColor: theme === "colorful" ? stage.color + "20" : undefined,
                        }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <stage.icon
                          className="h-6 w-6 relative z-10"
                          style={{
                            color: theme === "colorful" ? stage.color : "var(--color-primary)",
                          }}
                        />
                        {/* Icon Pulse Effect */}
                        <motion.div
                          className="absolute inset-0 rounded-2xl"
                          style={{
                            backgroundColor: theme === "colorful" ? stage.color : "var(--color-primary)",
                          }}
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0, 0.3],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                      </motion.div>
                      <Badge
                        variant="outline"
                        className="px-3 py-1 text-sm font-medium"
                        style={{
                          borderColor: theme === "colorful" ? stage.color : undefined,
                          color: theme === "colorful" ? stage.color : undefined,
                          background: theme === "colorful" ? stage.color + "10" : undefined,
                        }}
                      >
                        {stage.year}
                      </Badge>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: 0.6, duration: 0.6 }
                      }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      <CardTitle className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                        {stage.title}
                      </CardTitle>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: 0.8, duration: 0.6 }
                      }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      <CardDescription className="text-base mb-4 leading-relaxed">
                        {stage.subtitle}
                      </CardDescription>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: 1.0, duration: 0.6 }
                      }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      <p className="text-sm text-muted-foreground/80 leading-relaxed mb-4">
                        {stage.description}
                      </p>
                    </motion.div>
                    
                    {/* Skills Pills */}
                    <motion.div 
                      className={cn(
                        "flex flex-wrap gap-2",
                        index % 2 === 0 ? "justify-center lg:justify-end" : "justify-center lg:justify-start"
                      )}
                      initial={{ opacity: 0 }}
                      whileInView={{
                        opacity: 1,
                        transition: { delay: 1.2, duration: 0.4 }
                      }}
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      {stage.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          className="px-2 py-1 text-xs rounded-full bg-muted/60 text-muted-foreground"
                          style={{
                            backgroundColor: theme === "colorful" ? stage.color + "15" : undefined,
                            color: theme === "colorful" ? stage.color : undefined,
                          }}
                          initial={{ 
                            opacity: 0, 
                            scale: 0,
                            x: index % 2 === 0 ? 50 : -50 // Start from opposite direction
                          }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                            x: 0,
                            transition: { 
                              delay: 1.3 + skillIndex * 0.1,
                              duration: 0.5,
                              type: "spring",
                              stiffness: 200
                            }
                          }}
                          whileHover={{ scale: 1.1 }}
                          viewport={{ once: false }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                  </CardHeader>
                </Card>
              </motion.div>

              {/* Enhanced Center Milestone */}
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                <motion.div
                  className="relative flex h-16 w-16 items-center justify-center"
                  initial={{ 
                    scale: 0, 
                    rotate: -360,
                    opacity: 0
                  }}
                  whileInView={{
                    scale: 1,
                    rotate: 0,
                    opacity: 1,
                    transition: {
                      type: "spring",
                      stiffness: 150,
                      damping: 12,
                      delay: 0.1
                    }
                  }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  {/* Outer Ring Animation */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-4"
                    style={{
                      borderColor: theme === "colorful" ? stage.color : "var(--color-primary)",
                    }}
                    animate={{
                      rotate: activeStage === index ? [0, 360] : 0,
                      scale: activeStage === index ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                      scale: { duration: 0.6 }
                    }}
                  />
                  
                  {/* Inner Circle */}
                  <motion.div
                    className="relative flex h-12 w-12 items-center justify-center rounded-full bg-card shadow-xl"
                    style={{
                      backgroundColor: theme === "colorful" ? stage.color + "20" : undefined,
                      boxShadow: theme === "colorful" 
                        ? `0 8px 32px ${stage.color}40, inset 0 1px 0 rgba(255,255,255,0.2)`
                        : undefined
                    }}
                    whileHover={{
                      scale: 1.2,
                      boxShadow: theme === "colorful"
                        ? `0 12px 40px ${stage.color}60`
                        : "0 12px 40px rgba(0,0,0,0.3)"
                    }}
                  >
                    <stage.icon
                      className="h-6 w-6 relative z-10"
                      style={{
                        color: theme === "colorful" ? stage.color : "var(--color-primary)",
                      }}
                    />
                  </motion.div>
                  
                  {/* Pulse Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: theme === "colorful" ? stage.color : "var(--color-primary)",
                    }}
                    animate={{
                      scale: activeStage === index ? [1, 2, 1] : [1, 1.5, 1],
                      opacity: [0.4, 0, 0.4],
                    }}
                    transition={{
                      duration: activeStage === index ? 1.5 : 3,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                  
                  {/* Connection Lines to Cards */}
                  <motion.div
                    className={cn(
                      "absolute top-1/2 w-16 h-0.5 -translate-y-1/2 hidden lg:block",
                      index % 2 === 0 ? "-left-16" : "-right-16"
                    )}
                    style={{
                      backgroundColor: theme === "colorful" ? stage.color : "var(--color-primary)",
                      opacity: 0.6,
                      transformOrigin: index % 2 === 0 ? "right center" : "left center"
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{
                      scaleX: 1,
                      opacity: 0.6,
                      transition: {
                        delay: 0.5,
                        duration: 0.8,
                        ease: "easeOut"
                      }
                    }}
                    viewport={{ once: false, amount: 0.3 }}
                  />
                  
                  {/* Connection Line Glow */}
                  <motion.div
                    className={cn(
                      "absolute top-1/2 w-16 h-1 -translate-y-1/2 blur-sm hidden lg:block",
                      index % 2 === 0 ? "-left-16" : "-right-16"
                    )}
                    style={{
                      backgroundColor: theme === "colorful" ? stage.color : "var(--color-primary)",
                      opacity: 0.3,
                      transformOrigin: index % 2 === 0 ? "right center" : "left center"
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{
                      scaleX: 1,
                      opacity: 0.3,
                      transition: {
                        delay: 0.6,
                        duration: 0.8,
                        ease: "easeOut"
                      }
                    }}
                    viewport={{ once: false, amount: 0.3 }}
                  />
                </motion.div>
              </div>

              {/* Mobile Connector */}
              {index < journeyStages.length - 1 && (
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 lg:hidden">
                  <motion.div
                    className="flex flex-col items-center gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{
                      opacity: 1,
                      transition: { delay: 0.8, duration: 0.5 }
                    }}
                    viewport={{ once: false }}
                  >
                    <div className="w-0.5 h-8 bg-gradient-to-b from-primary/50 via-primary to-primary/50" />
                    <motion.div
                      animate={{
                        y: [0, 8, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <ArrowRight
                        className="h-6 w-6 rotate-90 text-primary"
                        style={{
                          color: theme === "colorful" ? journeyStages[index + 1]?.color : undefined,
                        }}
                      />
                    </motion.div>
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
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
  const { theme } = useTheme();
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
    <div className="relative min-h-screen bg-background/95 text-foreground">
      <BinaryRain active={theme === "colorful"} tone={theme} />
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
          <FloatingHeroIcons tone={theme} />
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

        <CareerJourney locale={locale} theme={theme} />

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
