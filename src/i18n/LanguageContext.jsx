import { useCallback, useEffect, useMemo, useState } from "react";
import { content } from "../content";
import { LanguageContext } from "./useLanguage";

const STORAGE_KEY = "yiwen-site-language";

function readInitialLanguage() {
  try {
    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (fromQuery === "zh" || fromQuery === "en") return fromQuery;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Private browsing can block storage; fall back to the default.
  }
  return "zh";
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.site.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.site.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures; the toggle still works for this session.
    }
  }, [lang, t]);

  const toggle = useCallback(() => setLang((current) => (current === "zh" ? "en" : "zh")), []);
  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, toggle, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}