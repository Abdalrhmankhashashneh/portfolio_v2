import { MoonStar, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/theme-context";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div whileTap={{ scale: 0.9 }}>
      <Button
        variant="ghost"
        size="icon"
        aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        onClick={toggleTheme}
        className="rounded-full border border-transparent hover:border-border"
      >
        {theme === "light" ? <MoonStar className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </Button>
    </motion.div>
  );
}

export default ThemeToggle;
