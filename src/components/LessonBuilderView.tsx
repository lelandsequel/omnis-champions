import React, { useState } from 'react';
import {
  ENVISION_TOPICS,
  THEMES,
  TRACKS,
  getTopicById,
  type EslMode,
  type ThemeId,
  type TrackId,
} from '../engine/envisionCatalog';
import type { GeneratedPacket } from '../engine/mathEngine';
import { MathVisual, TrackIcon } from './MathVisual';

interface LessonBuilderViewProps {
  topicId: number;
  track: TrackId;
  eslMode: EslMode;
  theme: ThemeId;
  packet: GeneratedPacket;
  onChangeTopic: (id: number) => void;
  onChangeTrack: (t: TrackId) => void;
  onChangeEsl: (m: EslMode) => void;
  onChangeTheme: (th: ThemeId) => void;
  onShuffleSeed: () => void;
}

export const LessonBuilderView: React.FC<LessonBuilderViewProps> = ({
  topicId,
  track,
  eslMode,
  theme,
  packet,
  onChangeTopic,
  onChangeTrack,
  onChangeEsl,
  onChangeTheme,
  onShuffleSeed,
}) => {
  const [showKey, setShowKey] = useState(false);
  const topic = getTopicById(topicId);
  const trackMeta = TRACKS[track];
  const themeMeta = THEMES[theme];

  const handlePrint = (withKey: boolean) => {
    setShowKey(withKey);
    setTimeout(() => window.print(), 60);
  };

  return (
    <div className="lesson-shell">
      {/* Control Strip (Hidden on Print) */}
      <section className="control-panel no-print" aria-label="Lesson configuration">
        <div className="control-row-top">
          <div className="field-group wide">
            <label htmlFor="topic-select" className="micro-label">
              enVision Mathematics · Grade 5 Common Core Topic
            </label>
            <select
              id="topic-select"
              className="select-input"
              value={topicId}
              onChange={(e) => onChangeTopic(Number(e.target.value))}
            >
              {ENVISION_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code}: {t.title} ({t.ccss})
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="theme-select" className="micro-label">
              Shared Class Theme (Same for All Kids)
            </label>
            <select
              id="theme-select"
              className="select-input"
              value={theme}
              onChange={(e) => onChangeTheme(e.target.value as ThemeId)}
            >
              {(Object.keys(THEMES) as ThemeId[]).map((k) => (
                <option key={k} value={k}>
                  {THEMES[k].name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="control-row-split">
          <div>
            <span className="micro-label">Equal-Status Champion Track (Zero Stigma on Printouts)</span>
            <div className="seg-group" role="tablist" aria-label="Champion tracks">
              {(['trailblazer', 'explorer', 'pathfinder'] as TrackId[]).map((id) => {
                const m = TRACKS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={track === id}
                    className={`seg-btn ${track === id ? 'active' : ''}`}
                    onClick={() => onChangeTrack(id)}
                  >
                    <TrackIcon shape={m.badgeShape} size={14} />
                    <span>{m.studentName}</span>
                    <em className="teacher-band-pill">{m.teacherBand}</em>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="micro-label">ESL / Multilingual Overlay (Works on Any Track)</span>
            <div className="seg-group" role="group" aria-label="ESL support mode">
              <button
                type="button"
                className={`seg-btn ${eslMode === 'off' ? 'active' : ''}`}
                onClick={() => onChangeEsl('off')}
              >
                Standard
              </button>
              <button
                type="button"
                className={`seg-btn ${eslMode === 'bilingual' ? 'active' : ''}`}
                onClick={() => onChangeEsl('bilingual')}
              >
                Bilingual EN + ES
              </button>
              <button
                type="button"
                className={`seg-btn ${eslMode === 'visual_esl' ? 'active' : ''}`}
                onClick={() => onChangeEsl('visual_esl')}
              >
                Visual ESL
              </button>
            </div>
          </div>
        </div>

        <div className="action-bar">
          <div className="verified-pill">
            <span className="status-dot" />
            <span>
              OMNIS Verified Exact Math · {packet.problems.length}/{packet.problems.length} Checked ({packet.receipt.receiptId})
            </span>
          </div>
          <div className="action-btns">
            <button type="button" className="ghost-btn" onClick={onShuffleSeed}>
              Fresh Numbers
            </button>
            <button
              type="button"
              className={`ghost-btn ${showKey ? 'active-outline' : ''}`}
              onClick={() => setShowKey((prev) => !prev)}
            >
              {showKey ? 'Hide Teacher Key' : 'Show Teacher Key'}
            </button>
            <button type="button" className="ghost-btn" onClick={() => handlePrint(true)}>
              Print Key
            </button>
            <button type="button" className="primary-btn" onClick={() => handlePrint(false)}>
              Print Student Sheet
            </button>
          </div>
        </div>
      </section>

      {/* Printable / Live Worksheet Surface */}
      <article className="worksheet-sheet" aria-label="Student lesson sheet">
        <header className="sheet-header">
          <div>
            <div className="sheet-kicker">
              <TrackIcon shape={trackMeta.badgeShape} size={14} />
              <span>
                {trackMeta.studentName} Mission · {themeMeta.name}
              </span>
            </div>
            <h2 className="sheet-title">
              {topic.code}: {topic.shortTitle}
            </h2>
            <p className="sheet-big-idea">{topic.bigIdea}</p>
          </div>

          <div className="sheet-student-meta">
            <div className="print-only name-lines">
              <div>Name: ______________________________</div>
              <div>Date: _______________</div>
            </div>
            <div className="no-print meta-right">
              <span className="ccss-tag">{topic.ccss}</span>
              <span className="meta-sub">{trackMeta.teacherBand}</span>
            </div>
          </div>
        </header>

        {/* Bilingual / ESL Companion Strip */}
        {eslMode !== 'off' && (
          <section className="esl-companion" aria-label="Math vocabulary and talk frames">
            <div className="esl-col">
              <div className="micro-label">
                {eslMode === 'bilingual' ? 'Math Word Wall · Vocabulario (EN / ES)' : 'Visual Math Word Wall'}
              </div>
              <div className="vocab-grid">
                {topic.vocab.map((v) => (
                  <div key={v.en} className="vocab-card">
                    <div className="vocab-head">
                      <strong>{v.en}</strong>
                      {eslMode === 'bilingual' && <span className="vocab-es">{v.es}</span>}
                      {eslMode === 'bilingual' && v.cognate && <span className="cognate-tag">Cognate</span>}
                    </div>
                    <p>{v.kidDefEn}</p>
                    {eslMode === 'bilingual' && <p className="es-copy">{v.kidDefEs}</p>}
                    <div className="vocab-ex">{v.example}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="esl-frames">
              <div className="micro-label">Champion Math Talk Frames</div>
              {topic.sentenceFrames.map((f, i) => (
                <div key={i} className="frame-item">
                  <p>{f.en}</p>
                  {eslMode === 'bilingual' && <p className="es-copy">{f.es}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Verified Problems */}
        <section className="problems-grid" aria-label="Verified practice problems">
          {packet.problems.map((p, idx) => (
            <div key={p.id} className="problem-card">
              <div className="problem-top">
                <span className="problem-num">
                  {idx + 1}. {p.slot}
                </span>
                <span className="proof-chip no-print">Verified · {p.proofHash.slice(0, 6)}</span>
              </div>

              <p className="problem-prompt">
                {eslMode === 'visual_esl' ? p.promptSimpleEn : p.promptEn}
              </p>

              {eslMode === 'bilingual' && <p className="problem-es">{p.promptEs}</p>}

              <MathVisual visual={p.visual} />

              <div className="hint-strip">
                <span className="hint-label">Champion Tip:</span> {p.hintEn}
                {eslMode === 'bilingual' && <span className="es-inline"> · {p.hintEs}</span>}
              </div>

              <div className="print-only work-space">
                <span>Show your thinking:</span>
              </div>

              {showKey && (
                <div className="teacher-key-box">
                  <div className="key-head">
                    <strong>Verified Answer: {p.answerDisplay}</strong>
                    <span className="key-proof">Solver Proof: {p.proofExpression}</span>
                  </div>
                  <ol className="key-steps">
                    {p.steps.map((s, si) => (
                      <li key={si}>{s}</li>
                    ))}
                  </ol>
                  <p className="key-misconception">
                    <strong>Watch For:</strong> {p.misconception}
                  </p>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Confidence Reflection Footer */}
        <footer className="champion-reflection">
          <div>
            <span className="micro-label">Champion Reflection · Reflexión</span>
            <p className="reflection-q">
              Circle one: &nbsp; [ Still Growing ] &nbsp;&nbsp; [ Getting Strong ] &nbsp;&nbsp; [ Ready to Teach a Friend ]
            </p>
          </div>
          <div className="praise-note no-print">
            <span className="micro-label">Teacher Growth-Mindset Praise</span>
            <p>“{topic.praise[track]}”</p>
          </div>
        </footer>
      </article>
    </div>
  );
};
