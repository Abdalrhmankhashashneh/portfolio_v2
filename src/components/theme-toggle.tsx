import { type ReactNode } from "react";
import { MoonStar, Palette, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme, type Theme } from "@/contexts/theme-context";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const nextTheme: Theme = theme === "light" ? "dark" : theme === "dark" ? "colorful" : "light";
  const labels: Record<Theme, string> = {
    light: "Switch to light mode",
    dark: "Switch to dark mode",
    colorful: "Switch to colorful mode",
  };

  const icons: Record<Theme, ReactNode> = {
    light: <Sun className="h-5 w-5" />,
    dark: <MoonStar className="h-5 w-5" />,
    colorful: <Palette className="h-5 w-5" />,
  };

  return (
    <motion.div whileTap={{ scale: 0.9 }}>
      <Button
        variant="ghost"
        size="icon"
        aria-label={labels[nextTheme]}
        onClick={toggleTheme}
        className="rounded-full border border-transparent hover:border-border"
      >
        {icons[nextTheme]}
      </Button>
    </motion.div>
  );
}

export default ThemeToggle;
