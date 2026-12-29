import React, { useEffect, useRef } from "react";
import { Megaphone, Music2, Users } from "lucide-react";
import "../css/Experience.css";
import { useLanguage } from "../i18n/useLanguage";

const roleIcons = {
  megaphone: Megaphone,
  music: Music2,
  users: Users,
};

export default function Experience({ campus = false }) {
  const { t } = useLanguage();
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const items = Array.from(timeline.querySelectorAll(".timeline-item"));
    if (!items.length) return;
    let frame = null;

    const updateProgress = () => {
      frame = null;
      const bounds = timeline.getBoundingClientRect();
      const readingPosition = window.innerHeight * 0.5;
      const trackHeight = Math.max(1, items.at(-1).getBoundingClientRect().bottom - bounds.top);
      const progress = Math.min(1, Math.max(0, (readingPosition - bounds.top) / trackHeight));
      const filledPosition = bounds.top + trackHeight * progress;
      timeline.style.setProperty("--timeline-track-height", `${trackHeight}px`);
      timeline.style.setProperty("--timeline-progress", progress);
      let currentIndex = -1;
      items.forEach((item, index) => {
        const year = item.querySelector(".timeline-year").getBoundingClientRect();
        const passed = year.top + year.height / 2 <= filledPosition;
        item.classList.toggle("is-passed", passed);
        if (passed) currentIndex = index;
      });
      items.forEach((item, index) => item.classList.toggle("is-current", index === currentIndex && bounds.bottom > 0));
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(timeline);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      timeline.style.removeProperty("--timeline-progress");
      timeline.style.removeProperty("--timeline-track-height");
      items.forEach((item) => item.classList.remove("is-passed", "is-current"));
    };
  }, [t, campus]);

  return (
    <section className="experience" id="experience">
      <div className="section-heading">
        <h2 className="card-title">{campus ? t.campusTitle : t.workTitle}</h2>
      </div>
      <div className="timeline-container" ref={timelineRef}>
        {(campus ? t.experience.slice(2) : t.experience.slice(0,2)).map((experience) => {
          const Icon = roleIcons[experience.icon] ?? Users;
          return (
            <article className="timeline-item" key={experience.organization}>
              <div className="timeline-year">{experience.year}</div>
              <div className="timeline-content">
                <div className="org-logo-container" aria-hidden="true">
                  <span className="org-icon"><Icon /></span>
                </div>
                <div className="exp-container">
                  <div className="timeline-header">
                    <div className="exp-organization">
                      <div className="exp-organization-name">{experience.organization}</div>
                      <div className="exp-role">{experience.role}</div>
                    </div>
                    <div className="exp-period">
                      <div>{experience.period}</div>
                      <div className="exp-location">{experience.location}</div>
                    </div>
                  </div>
                  <ul className="exp-details">
                    {experience.details.map((detail) => (
                      <li key={detail.label}>
                        <span><span className="exp-project-name">{detail.label}</span>{detail.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}