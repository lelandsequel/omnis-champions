import React from 'react';
import { getTopicById } from '../engine/envisionCatalog';
import { buildStationPlan, type ClassroomRoster } from '../engine/classroomTools';

interface StationPlanViewProps {
  topicId: number;
  roster: ClassroomRoster;
  onChangeRoster: (r: ClassroomRoster) => void;
}

export const StationPlanView: React.FC<StationPlanViewProps> = ({
  topicId,
  roster,
  onChangeRoster,
}) => {
  const topic = getTopicById(topicId);
  const blocks = buildStationPlan(topicId, roster);

  const updateCount = (key: 'trailblazers' | 'explorers' | 'pathfinders' | 'eslLearners', val: number) => {
    const next = { ...roster, [key]: val };
    next.totalStudents = next.trailblazers + next.explorers + next.pathfinders;
    onChangeRoster(next);
  };

  return (
    <div className="station-shell">
      <section className="control-panel" data-tour="station-plan">
        <div className="station-header">
          <div>
            <span className="micro-label">60-Minute enVision Math Block · Small-Group Rotation</span>
            <h2 className="sheet-title">
              {topic.code}: {topic.shortTitle} — {roster.totalStudents} Champions
            </h2>
          </div>
          <button type="button" className="ghost-btn no-print" onClick={() => window.print()}>
            Print Rotation Plan
          </button>
        </div>

        <div className="slider-grid no-print">
          <div className="slider-card">
            <div className="slider-top">
              <span>Trailblazers (G2–3 Bridge)</span>
              <strong>{roster.trailblazers} kids</strong>
            </div>
            <input
              type="range"
              min={2}
              max={15}
              value={roster.trailblazers}
              onChange={(e) => updateCount('trailblazers', Number(e.target.value))}
            />
          </div>
          <div className="slider-card">
            <div className="slider-top">
              <span>Explorers (G5 Core)</span>
              <strong>{roster.explorers} kids</strong>
            </div>
            <input
              type="range"
              min={4}
              max={20}
              value={roster.explorers}
              onChange={(e) => updateCount('explorers', Number(e.target.value))}
            />
          </div>
          <div className="slider-card">
            <div className="slider-top">
              <span>Pathfinders (G6–7 Stretch)</span>
              <strong>{roster.pathfinders} kids</strong>
            </div>
            <input
              type="range"
              min={2}
              max={14}
              value={roster.pathfinders}
              onChange={(e) => updateCount('pathfinders', Number(e.target.value))}
            />
          </div>
          <div className="slider-card">
            <div className="slider-top">
              <span>ESL / Multilingual (Across All Tracks)</span>
              <strong>{roster.eslLearners} kids</strong>
            </div>
            <input
              type="range"
              min={0}
              max={roster.totalStudents}
              value={Math.min(roster.eslLearners, roster.totalStudents)}
              onChange={(e) => updateCount('eslLearners', Number(e.target.value))}
            />
          </div>
        </div>
      </section>

      <section className="rotation-grid" aria-label="Station rotation timeline">
        {blocks.map((b) => (
          <div key={b.round} className="rotation-card">
            <div className="rotation-top">
              <strong>{b.round}</strong>
              <span className="ccss-tag">{b.minutes}</span>
            </div>
            <div className="station-lanes">
              <div className="lane">
                <span className="micro-label">Teacher Table</span>
                <p>{b.teacherTable}</p>
              </div>
              <div className="lane">
                <span className="micro-label">Champion Practice</span>
                <p>{b.championPractice}</p>
              </div>
              <div className="lane">
                <span className="micro-label">Partner &amp; ESL Math Talk</span>
                <p>{b.partnerTalk}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="praise-panel">
        <span className="micro-label">Every Kid Feels Like a Champion — Growth-Mindset Praise Scripts</span>
        <div className="praise-three">
          <div className="praise-box">
            <strong>Trailblazers</strong>
            <p>“{topic.praise.trailblazer}”</p>
          </div>
          <div className="praise-box">
            <strong>Explorers</strong>
            <p>“{topic.praise.explorer}”</p>
          </div>
          <div className="praise-box">
            <strong>Pathfinders</strong>
            <p>“{topic.praise.pathfinder}”</p>
          </div>
        </div>
      </section>
    </div>
  );
};
