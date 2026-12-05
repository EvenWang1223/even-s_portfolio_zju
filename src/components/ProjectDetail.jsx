import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import "../css/ProjectDetail.css";
import { useLanguage } from "../i18n/useLanguage";

export default function ProjectDetail({ detail, onClose }) {
  const { t } = useLanguage();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  return createPortal(
    <div
      className="project-detail-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="project-detail-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        ref={panelRef}
      >
        <button ref={closeRef} type="button" className="project-detail-close" onClick={onClose} aria-label={detail.close} title={detail.close}>
          <X size={18} aria-hidden="true" />
        </button>
        <div className="project-detail-scroll">
          <header className="project-detail-header">
            <p className="project-detail-kicker">{detail.kicker}</p>
            <h2 id="project-detail-title">{detail.title}</h2>
            <p className="project-detail-subtitle">{detail.subtitle}</p>
            <div className="project-detail-meta">
              <div className="project-detail-meta-row">
                <span className="project-detail-meta-label">{detail.roleLabel}</span>
                <span className="project-detail-role">{detail.role}</span>
              </div>
              <div className="project-detail-meta-row is-keywords">
                <span className="project-detail-meta-label">{detail.keywordLabel}</span>
                <ul className="project-detail-keywords">
                  {detail.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
                </ul>
              </div>
            </div>
          </header>

          <div className="project-detail-body">
            {detail.sections.map((section) => (
              <section className="project-detail-section" key={section.title}>
                <h3>{section.title}</h3>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.blocks?.map((block) => (
                  <div className="project-detail-block" key={block.title}>
                    <h4>{block.title}</h4>
                    {block.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {block.bullets && (
                      <ul>
                        {block.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            ))}
          </div>

          <footer className="project-detail-footer">
            <button type="button" className="project-detail-done" onClick={onClose}>{detail.close}</button>
            <span>{t.ui.titles.projects}</span>
          </footer>
        </div>
      </div>
    </div>,
    document.body
  );
}