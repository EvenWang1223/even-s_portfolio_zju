import React from "react";
import "../css/News.css";
import { useLanguage } from "../i18n/useLanguage";

function NewsSegment({ segment }) {
  if (segment.href) {
    return <a className="news-ref" href={segment.href} target="_blank" rel="noreferrer">{segment.text}</a>;
  }
  if (segment.strong) return <strong className="news-ref">{segment.text}</strong>;
  return segment.text;
}

export default function News() {
  const { t } = useLanguage();

  return (
    <section className="News" id="news">
      <div className="section-heading">
        <h2 className="card-title">{t.ui.nav.news}</h2>
      </div>
      <ul className="news-list">
        {t.news.map((item) => (
          <li key={item.date}>
            <div className="news-time">{item.date}</div>
            <div className="news-content">{item.segments.map((segment, index) => <NewsSegment segment={segment} key={`${item.date}-${index}`} />)}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}