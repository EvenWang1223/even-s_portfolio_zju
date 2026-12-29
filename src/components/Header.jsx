import React, { useEffect, useState } from "react";
import { Award, BriefcaseBusiness, FolderKanban, GraduationCap, Newspaper, UserRound } from "lucide-react";
import "../css/Header.css";
import { useLanguage } from "../i18n/useLanguage";

const NAV_ITEMS = [
  { id: "about", icon: UserRound },
  { id: "news", icon: Newspaper },
  { id: "education", icon: GraduationCap },
  { id: "projects", icon: FolderKanban },
  { id: "experience", icon: BriefcaseBusiness },
  { id: "awards", icon: Award },
];

export default function Header() {
  const { t, toggle } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY >= 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleClick = (id) => {
    const target = id === "about" ? document.querySelector("#about .intro-text") : document.getElementById(id);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header style={{ "--nav-count": NAV_ITEMS.length }} className={`header-wrapper ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="header-container">
        <button className="header-name brand-button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img width="38" height="38" src={import.meta.env.BASE_URL + "gu/icon.png"} alt="" />
          <span className="brand-name">
            {t.hero.name}
            <span className="brand-latin">{t.hero.latin}</span>
          </span>
        </button>
        <nav className={`header-nav ${menuOpen ? "show" : ""}`}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} className="nav-item" onClick={() => handleClick(item.id)}>
                <span className="nav-item-content"><Icon aria-hidden="true" />{t.ui.nav[item.id]}</span>
              </button>
            );
          })}
        </nav>
        <div className="header-actions">
          <button className="lang-toggle" type="button" onClick={toggle} aria-label={t.ui.langToggleLabel} title={t.ui.langToggleLabel}>
            {t.ui.langToggle}
          </button>
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.ui.menuClose : t.ui.menuOpen}
            aria-expanded={menuOpen}
          >
            <span className="bar bar1" /><span className="bar bar2" /><span className="bar bar3" />
          </button>
        </div>
      </div>
    </header>
  );
}