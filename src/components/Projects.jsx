import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import "../css/Projects.css";
import { useLanguage } from "../i18n/useLanguage";
import ProjectDetail from "./ProjectDetail";

function ProjectTags({ tags = [] }) {
  if (!tags.length) return null;
  return <ul className="project-tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

function ProjectLightbox({ images, index, title, t, closeLabel, onClose, onNavigate }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") onNavigate(1);
      else if (event.key === "ArrowLeft") onNavigate(-1);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onNavigate]);

  const single = images.length <= 1;

  return createPortal(
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {!single && (
        <button type="button" className="lightbox-arrow is-prev" onClick={() => onNavigate(-1)} aria-label={t.ui.prevImage}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
      )}
      <figure className="lightbox-figure">
        <img className="lightbox-image" src={images[index]} alt={`${title} ${index + 1}`} />
      </figure>
      {!single && (
        <button type="button" className="lightbox-arrow is-next" onClick={() => onNavigate(1)} aria-label={t.ui.nextImage}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      )}
      <button type="button" className="lightbox-close" onClick={onClose} aria-label={closeLabel} title={closeLabel}>
        <X size={18} aria-hidden="true" />
      </button>
      <span className="lightbox-count" aria-live="polite">
        {index + 1} / {images.length}
      </span>
    </div>,
    document.body
  );
}

function ProjectMedia({ project, t }) {
  const images = project.images?.length ? project.images : [project.image];
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const touchStartX = useRef(null);
  const total = images.length;

  const go = useCallback(
    (delta) => setIndex((current) => (current + delta + total) % total),
    [total],
  );
  const openLightbox = (i) => setLightbox(i);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const navigateLightbox = useCallback(
    (delta) => setLightbox((current) => (current == null ? null : (current + delta + total) % total)),
    [total],
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start == null || end == null) return;
    const delta = end - start;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
  };

  return (
    <div
      className={`project-media-frame${total > 1 ? " has-carousel" : ""}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="project-carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label={project.title}
        tabIndex={total > 1 ? 0 : -1}
        onKeyDown={handleKeyDown}
      >
        {images.map((src, i) => (
          <img
            key={src}
            className={`project-media project-slide${i === index ? " is-active" : ""}`}
            src={src}
            alt={`${project.title} ${i + 1}`}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            aria-hidden={i !== index}
            role="button"
            tabIndex={i === index ? 0 : -1}
            aria-label={t.ui.viewOriginal}
            onClick={() => openLightbox(i)}
            onKeyDown={(event) => {
              if (event.key === "Enter") openLightbox(i);
            }}
          />
        ))}
      </div>
      {total > 1 && (
        <>
          <button type="button" className="carousel-arrow is-prev" onClick={() => go(-1)} aria-label={t.ui.prevImage}>
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button type="button" className="carousel-arrow is-next" onClick={() => go(1)} aria-label={t.ui.nextImage}>
            <ChevronRight size={15} aria-hidden="true" />
          </button>
          <span className="carousel-count" aria-live="polite">
            {index + 1} / {total}
          </span>
          <div className="carousel-dots">
            {images.map((src, i) => (
              <button
                key={`dot-${src}`}
                type="button"
                className={`carousel-dot${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={t.ui.imageCounter.replace("{n}", i + 1).replace("{total}", total)}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
      {lightbox != null && (
        <ProjectLightbox
          images={images}
          index={lightbox}
          title={project.title}
          t={t}
          closeLabel={t.ui.closeLightbox}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </div>
  );
}

function ProjectFooter({ project, onOpen }) {
  return (
    <div className="project-footer">
      <ProjectTags tags={project.tags} />
      {project.detail && (
        <button
          type="button"
          className="project-detail-trigger"
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
        >
          {project.detail.button}
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen, t }) {
  return (
    <article className="project-card">
      <ProjectMedia project={project} t={t} />
      <div className="project-body">
        <div className="project-eyebrow">
          <span className="project-meta">{project.meta}</span>
          {project.note && <span className="project-note-tag">{project.note}</span>}
        </div>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p className="project-text">{project.text}</p>
        <ProjectFooter project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

function FeaturedProject({ project, onOpen, t }) {
  return (
    <article className="project-card is-featured">
      <ProjectMedia project={project} t={t} />
      <div className="project-body">
        <div className="project-eyebrow">
          <span className="project-meta">{project.meta}</span>
          {project.role && <span className="project-role">{t.ui.roleLabel} · {project.role}</span>}
        </div>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p className="project-text">{project.text}</p>
        <ProjectFooter project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState(null);
  const closeDetail = useCallback(() => setActiveProject(null), []);
  const featured = t.projects.find((project) => project.featured);
  const rest = t.projects.filter((project) => !project.featured);

  return (
    <section className="card projects-section" id="projects">
      <div className="section-heading">
        <h2 className="card-title">{t.ui.titles.projects}</h2>
        <span className="section-count" aria-hidden="true">{String(t.projects.length).padStart(2, "0")}</span>
      </div>
      {featured && <FeaturedProject project={featured} onOpen={setActiveProject} t={t} />}
      <div className="project-grid">
        {rest.map((project) => <ProjectCard project={project} onOpen={setActiveProject} t={t} key={project.id} />)}
      </div>
      <p className="portfolio-progress-text">{t.ui.moreProjects}</p>
      {activeProject?.detail && <ProjectDetail detail={activeProject.detail} onClose={closeDetail} />}
    </section>
  );
}