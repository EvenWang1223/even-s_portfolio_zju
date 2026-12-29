import { Landmark, Trophy } from "lucide-react";
import "../css/AcademicBackground.css";
import { useLanguage } from "../i18n/useLanguage";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section className="academic-section" id="education" aria-labelledby="education-heading">
      <div className="section-heading">
        <h2 className="card-title" id="education-heading">{t.ui.titles.education}</h2>
      </div>
      <ul className="academic-list education-path">
        {t.education.items.map((item, index) => (
          <li className="academic-item" key={`${item.institution}-${index}`}>
            <span className="school-emblem" aria-hidden="true"><Landmark /></span>
            <div className="academic-details">
              <div className="academic-item-heading"><h3>{item.institution}</h3></div>
              <div className="education-meta">
                {item.degree && <span className="education-degree">{item.degree}</span>}
                {item.period && <span className="education-period">{item.period}</span>}
              </div>
              {item.field && <p className="academic-subtitle">{item.field}</p>}
              {item.description && <p className="academic-description">{item.description}</p>}
            </div>
            {item.location && <span className="academic-location">{item.location}</span>}
            {item.courses && (
              <details className="course-list" open>
                <summary>{item.courses.label}</summary>
                <ul>{item.courses.items.map(course => (
                  <li key={course.name}>
                    <span>{course.name}</span>
                    <span className="course-score">{course.score}{item.courses.scoreSuffix}</span>
                  </li>
                ))}</ul>
              </details>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AwardsSection() {
  const { t } = useLanguage();

  return (
    <section className="academic-section" id="awards" aria-labelledby="awards-heading">
      <div className="section-heading">
        <h2 className="card-title" id="awards-heading">{t.ui.titles.awards}</h2>
      </div>
      <ul className="academic-list awards-list">
        {t.awards.items.map((item, index) => (
          <li className="academic-item" key={`${item.title}-${index}`}>
            <span className="honor-emblem" aria-hidden="true"><Trophy /></span>
            <div className="academic-details">
              <div className="academic-item-heading"><h3>{item.title}</h3></div>
              {item.organization && <p className="academic-subtitle">{item.organization}</p>}
            </div>
            {item.year && <span className="award-year">{item.year}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}