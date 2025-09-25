import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { type Locale, supportedLocales } from "@/data/profile";

interface LocaleContextValue {
  locale: Locale;
  setLocale: Dispatch<SetStateAction<Locale>>;
  toggleLocale: () => void;
  direction: "ltr" | "rtl";
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem("portfolio:locale");
  if (stored && supportedLocales.includes(stored as Locale)) {
    return stored as Locale;
  }

  const browser = window.navigator.language.slice(0, 2) as Locale;
  return supportedLocales.includes(browser) ? browser : "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("portfolio:locale", locale);
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale,
    toggleLocale: () => setLocale((prev) => (prev === "en" ? "ar" : "en")),
    direction: locale === "ar" ? "rtl" : "ltr",
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
}
