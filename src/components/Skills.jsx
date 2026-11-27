import React from 'react';
import { SKILL_GROUPS } from '../data/profile';
import InteractiveSkillOrb from './InteractiveSkillOrb';

export default function Skills({ writePhase = 'idle' }) {
  const isWriting = writePhase === 'writing';
  const showBadge = writePhase === 'writing' || writePhase === 'done';

  return (
    <section id="skills" className="section-block skills-section" data-story-chapter="skills">
      <div className="container">
        {/* EXACT ORIGINAL HEADER (Unchanged) */}
        <div className="section-header-row reveal-block">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Capabilities
            </span>
            <h2 className="section-title-serif">
              TECHNICAL
              <br />
              FOUNDATIONS.
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            {showBadge && (
              <div className="scan-status-pill" style={{ marginBottom: 0 }} aria-live="polite">
                <span className="scan-status-dot" />
                <span>
                  {isWriting
                    ? 'Writing memorized capabilities...'
                    : 'Capabilities documented ✓'}
                </span>
              </div>
            )}
            <span className="section-index">03</span>
          </div>
        </div>

        {/* TWO-COLUMN BALANCED STAGE: 3D MOVING AI-Q SPHERE ON LEFT, ORIGINAL SKILLS ON RIGHT */}
        <div className="skills-split-stage-grid">
          {/* LEFT SIDE: 3D AI-Q CONSTELLATION CORE (Matching reference video exactly) */}
          <div className="skills-orb-left-stage reveal-block">
            <InteractiveSkillOrb />
          </div>

          {/* RIGHT SIDE: EXACT ORIGINAL EDITORIAL SKILLS ROWS */}
          <div className={`skills-editorial-grid ${isWriting ? 'is-writing-skills' : ''}`}>
            {SKILL_GROUPS.map((group, rowIdx) => (
              <div
                key={group.title}
                className="skill-row reveal-block"
                style={{ '--row-delay': `${rowIdx * 0.55}s` }}
              >
                <span className="skill-row-num">{group.index}</span>
                <h3 className="skill-row-title">{group.title}</h3>
                <div className="skill-items-editorial">
                  {group.items.map((skill, wordIdx) => (
                    <span
                      key={skill}
                      className="skill-word"
                      style={{
                        '--word-delay': `${rowIdx * 0.55 + wordIdx * 0.09}s`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
