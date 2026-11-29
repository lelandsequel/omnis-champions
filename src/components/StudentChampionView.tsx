import React, { useState } from 'react';
import {
  THEMES,
  TRACKS,
  getTopicById,
  type ThemeId,
  type TrackId,
} from '../engine/envisionCatalog';
import {
  checkStudentAnswer,
  type GeneratedPacket,
} from '../engine/mathEngine';
import { MathVisual, TrackIcon } from './MathVisual';

interface StudentChampionViewProps {
  topicId: number;
  track: TrackId;
  theme: ThemeId;
  packet: GeneratedPacket;
  onChangeTrack: (t: TrackId) => void;
  onShuffleSeed: () => void;
}

export const StudentChampionView: React.FC<StudentChampionViewProps> = ({
  topicId,
  track,
  theme,
  packet,
  onChangeTrack,
  onShuffleSeed,
}) => {
  const [studentName, setStudentName] = useState('');
  const [bilingual, setBilingual] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Record<string, 'idle' | 'correct' | 'retry'>>({});
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});

  const topic = getTopicById(topicId);
  const trackMeta = TRACKS[track];
  const themeMeta = THEMES[theme];

  const solvedCount = packet.problems.filter((p) => status[p.id] === 'correct').length;
  const allSolved = solvedCount === packet.problems.length;

  const handleCheck = (problemId: string) => {
    const prob = packet.problems.find((p) => p.id === problemId);
    if (!prob) return;
    const isRight = checkStudentAnswer(prob, answers[problemId] || '');
    setStatus((prev) => ({ ...prev, [problemId]: isRight ? 'correct' : 'retry' }));
    if (!isRight) {
      setHintsOpen((prev) => ({ ...prev, [problemId]: true }));
    }
  };

  const resetProgress = () => {
    setAnswers({});
    setStatus({});
    setHintsOpen({});
    onShuffleSeed();
  };

  return (
    <div className="student-shell">
      <section className="student-banner" data-tour="student-banner">
        <div>
          <span className="micro-label">
            {bilingual ? 'Student Champion Mode · Modo Campeón' : 'Student Champion Mode'}
          </span>
          <h2 className="sheet-title">
            {themeMeta.name}: {topic.shortTitle}
          </h2>
          <p className="sheet-big-idea">
            {bilingual
              ? 'Every mission builds champion math power. Take your time — hints are always free! · ¡Cada misión fortalece tu poder matemático!'
              : 'Every mission builds champion math power. Take your time — hints are always free!'}
          </p>
        </div>

        <div className="student-controls">
          <input
            type="text"
            className="name-input"
            placeholder={bilingual ? 'Your Name / Tu Nombre' : 'Your Name'}
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            aria-label="Student name"
          />
          <button
            type="button"
            className={`ghost-btn ${bilingual ? 'active-outline' : ''}`}
            onClick={() => setBilingual((b) => !b)}
          >
            {bilingual ? 'EN + Español: ON' : 'Español: OFF'}
          </button>
        </div>
      </section>

      {/* Equal-Status Mission Switcher (NO Grade Levels Shown!) */}
      <section className="mission-bar" aria-label="Choose your mission badge">
        <div className="seg-group">
          {(['trailblazer', 'explorer', 'pathfinder'] as TrackId[]).map((id) => {
            const m = TRACKS[id];
            return (
              <button
                key={id}
                type="button"
                className={`seg-btn ${track === id ? 'active' : ''}`}
                onClick={() => {
                  setStatus({});
                  setAnswers({});
                  setHintsOpen({});
                  onChangeTrack(id);
                }}
              >
                <TrackIcon shape={m.badgeShape} size={15} />
                <span>{m.studentName}</span>
              </button>
            );
          })}
        </div>

        <div className="progress-pill">
          <span>Champion Progress</span>
          <strong>
            {solvedCount} / {packet.problems.length}
          </strong>
        </div>
      </section>

      {allSolved && (
        <section className="champion-cert" role="status" data-testid="champion-certificate">
          <div className="cert-kicker">OMNIS CHAMPION CERTIFICATE · CERTIFICADO DE CAMPEÓN</div>
          <h3>
            {studentName.trim() ? `${studentName.trim()} — ` : ''}Mission Mastered!
          </h3>
          <p className="cert-praise">“{topic.praise[track]}”</p>
          <p className="cert-meta">
            {trackMeta.studentName} · {topic.code}: {topic.shortTitle} · {themeMeta.name}
          </p>
          <div className="cert-actions no-print">
            <button type="button" className="primary-btn" onClick={() => window.print()}>
              Print Champion Certificate
            </button>
            <button type="button" className="ghost-btn" onClick={resetProgress}>
              New Champion Mission
            </button>
          </div>
        </section>
      )}

      <section className="student-cards">
        {packet.problems.map((p, idx) => {
          const st = status[p.id] || 'idle';
          return (
            <div key={p.id} className={`student-card ${st === 'correct' ? 'solved' : ''}`}>
              <div className="problem-top">
                <span className="problem-num">
                  Mission {idx + 1} · {p.slot}
                </span>
                {st === 'correct' && <span className="solved-badge">Mastered</span>}
              </div>

              <p className="problem-prompt">{p.promptEn}</p>
              {bilingual && <p className="problem-es">{p.promptEs}</p>}

              <MathVisual visual={p.visual} />

              <div className="answer-row">
                <input
                  type="text"
                  className="answer-input"
                  placeholder={bilingual ? 'Type answer / Escribe tu respuesta' : 'Type your answer'}
                  value={answers[p.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [p.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheck(p.id);
                  }}
                  aria-label={`Answer for mission ${idx + 1}`}
                />
                <button
                  type="button"
                  className="primary-btn compact"
                  onClick={() => handleCheck(p.id)}
                >
                  Check
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => setHintsOpen((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                >
                  {hintsOpen[p.id] ? 'Hide Tip' : 'Tip'}
                </button>
              </div>

              {st === 'retry' && (
                <div className="warm-feedback">
                  Great try! Check the Champion Tip below and test one more step — you are right on the edge of it.
                  {bilingual && ' · ¡Buen intento! Mira la pista abajo y vuelve a intentar.'}
                </div>
              )}

              {st === 'correct' && (
                <div className="win-feedback">
                  Champion work! Verified answer: <strong>{p.answerDisplay}</strong>
                  {bilingual && ' · ¡Excelente trabajo de campeón!'}
                </div>
              )}

              {hintsOpen[p.id] && (
                <div className="hint-strip">
                  <span className="hint-label">Champion Tip:</span> {p.hintEn}
                  {bilingual && <span className="es-inline"> · {p.hintEs}</span>}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
};
