import { Languages } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/contexts/locale-context";

const localeLabels: Record<string, string> = {
  en: "English",
  ar: "العربية"
};

export function LanguageToggle() {
  const { locale, toggleLocale } = useLocale();

  return (
    <motion.div whileTap={{ scale: 0.9 }}>
      <Button
        variant="outline"
        size="sm"
        className="gap-2 rounded-full border-border/60 bg-background/80 px-4"
        onClick={toggleLocale}
        aria-label={locale === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
      >
        <Languages className="h-4 w-4" />
        {localeLabels[locale]}
      </Button>
    </motion.div>
  );
}

export default LanguageToggle;
