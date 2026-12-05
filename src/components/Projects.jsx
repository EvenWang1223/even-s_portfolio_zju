import React, { useCallback, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import "../css/Projects.css";
import { useLanguage } from "../i18n/useLanguage";
import ProjectDetail from "./ProjectDetail";

function ProjectTags({ tags = [] }) {
  if (!tags.length) return null;
  return <ul className="project-tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

function ProjectMedia({ project, t }) {
  const images = project.images?.length ? project.images : [project.image];
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = images.length;

  const go = useCallback(
    (delta) => setIndex((current) => (current + delta + total) % total),
    [total],
  );

  if (total <= 1) {
    return (
      <div className="project-media-frame">
        <img className="project-media" src={images[0]} alt={project.title} loading="lazy" decoding="async" />
      </div>
    );
  }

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
      className="project-media-frame has-carousel"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="project-carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label={project.title}
        tabIndex={0}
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
          />
        ))}
      </div>
      <button
        type="button"
        className="carousel-arrow is-prev"
        onClick={() => go(-1)}
        aria-label={t.ui.prevImage}
      >
        <ChevronLeft size={15} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="carousel-arrow is-next"
        onClick={() => go(1)}
        aria-label={t.ui.nextImage}
      >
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