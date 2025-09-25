import type { Locale } from "@/data/profile";

export const labels: Record<Locale, {
  navigation: {
    contact: string;
    experience: string;
    projects: string;
    skills: string;
  };
  sections: {
    summary: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    volunteer: string;
    contact: string;
  };
  actions: {
    downloadResume: string;
    viewLinkedin: string;
    viewGithub: string;
    viewPortfolio: string;
    emailMe: string;
    copyPhone: string;
  };
  misc: {
    present: string;
    phoneCopied: string;
  };
}> = {
  en: {
    navigation: {
      contact: "Contact",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills"
    },
    sections: {
      summary: "About",
      experience: "Experience",
      projects: "Featured Projects",
      skills: "Skills",
      education: "Education",
      volunteer: "Community",
      contact: "Let's connect"
    },
    actions: {
      downloadResume: "Download résumé (PDF)",
      viewLinkedin: "View LinkedIn",
      viewGithub: "Open GitHub",
      viewPortfolio: "View portfolio",
      emailMe: "Email me",
      copyPhone: "Copy phone"
    },
    misc: {
      present: "Present",
      phoneCopied: "Phone copied!"
    }
  },
  ar: {
    navigation: {
      contact: "اتصال",
      experience: "الخبرة",
      projects: "المشاريع",
      skills: "المهارات"
    },
    sections: {
      summary: "نبذة",
      experience: "الخبرات",
      projects: "مشاريع مختارة",
      skills: "المهارات",
      education: "التعليم",
      volunteer: "المجتمع",
      contact: "تواصل معي"
    },
    actions: {
  downloadResume: "تحميل السيرة الذاتية (PDF)",
  viewLinkedin: "عرض لينكدإن",
  viewGithub: "عرض GitHub",
  viewPortfolio: "عرض المعرض",
      emailMe: "إرسال بريد",
      copyPhone: "نسخ رقم الهاتف"
    },
    misc: {
      present: "حتى الآن",
      phoneCopied: "تم نسخ الهاتف"
    }
  }
};
