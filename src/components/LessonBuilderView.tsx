import React from 'react';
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
  showKey: boolean;
  wordWallOpen: boolean;
  onToggleKey: () => void;
  onSetShowKey: (v: boolean) => void;
  onToggleWordWall: () => void;
  onChangeTopic: (id: number) => void;
  onChangeTrack: (t: TrackId) => void;
  onChangeEsl: (m: EslMode) => void;
  onChangeTheme: (th: ThemeId) => void;
  onShuffleSeed: () => void;
  onStartTour: () => void;
}

export const LessonBuilderView: React.FC<LessonBuilderViewProps> = ({
  topicId,
  track,
  eslMode,
  theme,
  packet,
  showKey,
  wordWallOpen,
  onToggleKey,
  onSetShowKey,
  onToggleWordWall,
  onChangeTopic,
  onChangeTrack,
  onChangeEsl,
  onChangeTheme,
  onShuffleSeed,
  onStartTour,
}) => {
  const topic = getTopicById(topicId);
  const trackMeta = TRACKS[track];
  const themeMeta = THEMES[theme];

  const handlePrint = (withKey: boolean) => {
    onSetShowKey(withKey);
    setTimeout(() => window.print(), 60);
  };

  return (
    <div className="lesson-shell">
      {/* Calm Editorial Hero (Hidden on Print) */}
      <section className="hero-intro no-print">
        <p className="eyebrow">enVision Mathematics · Grade 5 Common Core</p>
        <h1 className="hero-title">
          Every kid feels like a <em>champion.</em>
        </h1>
        <p className="hero-lede">
          One shared classroom story across Grade 2–3 bridges, Grade 5 core, Grade 6–7 stretch, and bilingual ESL support—with exact math verified before you print.{' '}
          <button type="button" className="text-action" onClick={onStartTour}>
            Take a 1-minute tour →
          </button>
        </p>
      </section>

      {/* Quiet Vellum Studio Bar (Hidden on Print) */}
      <section className="vellum-bar no-print" aria-label="Lesson studio controls">
        <div className="bar-primary">
          <div className="bar-field topic-field" data-tour="topic-select">
            <label htmlFor="topic-select" className="micro-label">
              Textbook Topic
            </label>
            <select
              id="topic-select"
              className="soft-select"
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

          <div className="bar-field" data-tour="champion-tracks">
            <span className="micro-label">Champion Track</span>
            <div className="pill-row" role="tablist" aria-label="Champion tracks">
              {(['trailblazer', 'explorer', 'pathfinder'] as TrackId[]).map((id) => {
                const m = TRACKS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={track === id}
                    className={`soft-pill ${track === id ? 'active' : ''}`}
                    onClick={() => onChangeTrack(id)}
                  >
                    <TrackIcon shape={m.badgeShape} size={13} />
                    <span>{m.studentName}</span>
                  </button>
                );
              })}
            </div>
            <span className="quiet-note">{trackMeta.teacherBand} — never printed on student sheets</span>
          </div>

          <div className="bar-field">
            <span className="micro-label">Language Support</span>
            <div className="pill-row" role="group" aria-label="ESL support mode">
              <button
                type="button"
                className={`soft-pill ${eslMode === 'off' ? 'active' : ''}`}
                onClick={() => onChangeEsl('off')}
              >
                English
              </button>
              <button
                type="button"
                className={`soft-pill ${eslMode === 'bilingual' ? 'active' : ''}`}
                onClick={() => onChangeEsl('bilingual')}
              >
                Bilingual EN + ES
              </button>
              <button
                type="button"
                className={`soft-pill ${eslMode === 'visual_esl' ? 'active' : ''}`}
                onClick={() => onChangeEsl('visual_esl')}
              >
                Simple Visual
              </button>
            </div>
          </div>
        </div>

        <div className="bar-utility" data-tour="print-actions">
          <div className="utility-left">
            <label htmlFor="theme-select" className="inline-label">
              Story Theme:
            </label>
            <select
              id="theme-select"
              className="inline-select"
              value={theme}
              onChange={(e) => onChangeTheme(e.target.value as ThemeId)}
            >
              {(Object.keys(THEMES) as ThemeId[]).map((k) => (
                <option key={k} value={k}>
                  {THEMES[k].name}
                </option>
              ))}
            </select>

            <button type="button" className="text-action" onClick={onShuffleSeed}>
              Fresh Numbers
            </button>
            <button
              type="button"
              className={`text-action ${showKey ? 'is-on' : ''}`}
              onClick={onToggleKey}
            >
              {showKey ? 'Hide Teacher Key' : 'Show Teacher Key'}
            </button>
          </div>

          <div className="utility-right">
            <button type="button" className="soft-btn" onClick={() => handlePrint(true)}>
              Print Key
            </button>
            <button type="button" className="pine-btn" onClick={() => handlePrint(false)}>
              Print Student Sheet
            </button>
          </div>
        </div>
      </section>

      {/* Main Frosted-Vellum Worksheet Sheet */}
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
              <span className="verified-note">Exact math verified by OMNIS</span>
            </div>
          </div>
        </header>

        {/* Calm Collapsible Word Wall Strip (Expands on Click, Prints Automatically when ESL is ON) */}
        {eslMode !== 'off' && (
          <section className="esl-drawer" data-tour="word-wall" aria-label="Math vocabulary and talk frames">
            <div className="esl-drawer-bar no-print">
              <div>
                <strong className="drawer-title">
                  {eslMode === 'bilingual'
                    ? 'Math Word Wall · Vocabulario (EN / ES)'
                    : 'Visual Math Word Wall & Talk Frames'}
                </strong>
                <span className="drawer-sub">
                  {topic.vocab.length} math cognates · {topic.sentenceFrames.length} sentence frames (included on printout)
                </span>
              </div>
              <button
                type="button"
                className="text-action"
                onClick={onToggleWordWall}
              >
                {wordWallOpen ? 'Hide Word Wall' : 'Preview Word Wall'}
              </button>
            </div>

            <div className={`esl-companion ${wordWallOpen ? 'is-open' : 'is-collapsed'}`}>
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
            </div>
          </section>
        )}

        {/* Airy Verified Problems */}
        <section className="problems-grid" aria-label="Verified practice problems">
          {packet.problems.map((p, idx) => (
            <div key={p.id} className="problem-card">
              <div className="problem-top">
                <span className="problem-num">
                  0{idx + 1} · {p.slot}
                </span>
              </div>

              <p className="problem-prompt">
                {eslMode === 'visual_esl' ? p.promptSimpleEn : p.promptEn}
              </p>

              {eslMode === 'bilingual' && <p className="problem-es">{p.promptEs}</p>}

              <MathVisual visual={p.visual} />

              <div className="hint-strip">
                <span className="hint-label">Tip:</span> {p.hintEn}
                {eslMode === 'bilingual' && <span className="es-inline"> · {p.hintEs}</span>}
              </div>

              <div className="print-only work-space">
                <span>Show your thinking:</span>
              </div>

              {showKey && (
                <div className="teacher-key-box">
                  <div className="key-head">
                    <strong>Verified Answer: {p.answerDisplay}</strong>
                    <span className="key-proof">{p.proofExpression}</span>
                  </div>
                  <ol className="key-steps">
                    {p.steps.map((s, si) => (
                      <li key={si}>{s}</li>
                    ))}
                  </ol>
                  <p className="key-misconception">
                    <strong>Gentle redirect:</strong> {p.misconception}
                  </p>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Quiet Reflection & Growth-Mindset Footer */}
        <footer className="champion-reflection">
          <div>
            <span className="micro-label">Champion Reflection</span>
            <p className="reflection-q">
              Circle one: &nbsp; Still Growing &nbsp;·&nbsp; Getting Strong &nbsp;·&nbsp; Ready to Teach a Friend
            </p>
          </div>
          <div className="praise-note no-print">
            <span className="micro-label">Say This Out Loud</span>
            <p>“{topic.praise[track]}”</p>
          </div>
        </footer>
      </article>
    </div>
  );
};
