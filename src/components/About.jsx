import React from "react";
import { Quote } from "lucide-react";
import "../css/About.css";
import { useLanguage } from "../i18n/useLanguage";

export default function About() {
  const { t } = useLanguage();
  const about = t.about;

  return (
    <section className="about" id="about">
      <div className="intro-text">
        {about.paragraphs.map((paragraph, paragraphIndex) => (
          <React.Fragment key={paragraphIndex}>
            {paragraph.map((segment, segmentIndex) => segment.strong
              ? <strong key={segmentIndex}>{segment.text}</strong>
              : <React.Fragment key={segmentIndex}>{segment.text}</React.Fragment>)}
            {paragraphIndex < about.paragraphs.length - 1 && <><br /><br /></>}
          </React.Fragment>
        ))}
        <aside className="callout callout-quote">
          <div className="callout-icon" aria-hidden="true"><Quote /></div>
          <blockquote className="callout-body">
            <p>{about.quote.text}</p>
            <footer>{about.quote.author}</footer>
          </blockquote>
        </aside>
      </div>
    </section>
  );
}