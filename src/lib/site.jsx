import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

const Site = createContext(null);
export const useSite = () => useContext(Site);

const read = (key, fallback) => {
  try {
    return localStorage.getItem(`mypower-site-${key}`) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(`mypower-site-${key}`, value);
  } catch {
    /* private window: the choice lasts until the page closes */
  }
};

/** The language and the light or dark theme. t("English", "বাংলা") returns the sentence for the active language. */
export function SiteProvider({ children }) {
  const [lang, setLang] = useState(() => read("lang", "bn"));
  const [theme, setTheme] = useState(() => read("theme", "light"));
  useEffect(() => {
    document.documentElement.lang = lang;
    save("lang", lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    save("theme", theme);
  }, [theme]);
  const t = useCallback((en, bn) => (lang === "bn" ? bn : en), [lang]);
  const value = useMemo(() => ({ lang, setLang, theme, setTheme, t, pick: (v) => (v && typeof v === "object" ? v[lang] : v) }), [lang, theme, t]);
  return <Site.Provider value={value}>{children}</Site.Provider>;
}

/** Sets the browser title and description of a page. */
export function useSeo(title, description) {
  const { t } = useSite();
  const { pathname } = useLocation();
  const site = t("MyPower Technology", "মাই পাওয়ার টেকনোলজি");
  useEffect(() => {
    document.title = title ? `${title} | ${site}` : site;
    if (description) document.querySelector('meta[name="description"]').content = description;
  }, [title, description, site, pathname]);
}
