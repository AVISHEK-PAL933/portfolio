import React from 'react';
import { EXPERIENCES } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="section-block experience-section" data-story-chapter="experience">
      <div className="container">
        <div className="section-header-row reveal-block">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Experience
            </span>
            <h2 className="section-title-serif">
              INDUSTRY
              <br />
              APPLICATION.
            </h2>
          </div>
          <span className="section-index">04</span>
        </div>

        <div className="timeline-wrapper reveal-block">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="timeline-item">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <p className="timeline-company">{exp.company}</p>
                </div>
                <div className="timeline-meta">
                  <div className="timeline-period">{exp.period}</div>
                  <div className="timeline-location">{exp.location}</div>
                </div>
              </div>

              <ul className="timeline-bullets">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="timeline-bullet">
                    <span className="timeline-bullet-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
