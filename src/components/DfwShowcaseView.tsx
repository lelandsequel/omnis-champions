import React, { useEffect, useMemo, useState } from 'react';
import {
  DFW_CAMPUS_LIST,
  DFW_CAMPUSES,
  MIDDLE_GRADE_LABELS,
  type DfwCampusId,
  type MiddleGradeId,
} from '../engine/dfwCampuses';
import {
  generateMiddlePacket,
  getUnitsForGrade,
} from '../engine/teksMiddleEngine';
import { TRACKS, type EslMode, type TrackId } from '../engine/envisionCatalog';
import { MathVisual, TrackIcon } from './MathVisual';

interface DfwShowcaseViewProps {
  initialCampus?: DfwCampusId;
  lockedCampus?: DfwCampusId;
}

type CampusTab = 'studio' | 'principal' | 'rotations';

export const DfwShowcaseView: React.FC<DfwShowcaseViewProps> = ({
  initialCampus = 'gaston',
  lockedCampus,
}) => {
  const [campusId, setCampusId] = useState<DfwCampusId>(lockedCampus ?? initialCampus);
  const campus = DFW_CAMPUSES[campusId];

  const [subTab, setSubTab] = useState<CampusTab>('studio');
  const [grade, setGrade] = useState<MiddleGradeId>(campus.defaultGrade);
  const [unitId, setUnitId] = useState<string>(getUnitsForGrade(campus.defaultGrade)[0].id);
  const [track, setTrack] = useState<TrackId>(campus.defaultTrack);
  const [eslMode, setEslMode] = useState<EslMode>(campus.defaultEsl);
  const [seed, setSeed] = useState<number>(1);
  const [showKey, setShowKey] = useState<boolean>(false);
  const [wordWallOpen, setWordWallOpen] = useState<boolean>(false);

  useEffect(() => {
    const target = lockedCampus ?? initialCampus;
    const next = DFW_CAMPUSES[target];
    setCampusId(target);
    setGrade(next.defaultGrade);
    setUnitId(getUnitsForGrade(next.defaultGrade)[0].id);
    setTrack(next.defaultTrack);
    setEslMode(next.defaultEsl);
  }, [initialCampus, lockedCampus]);

  const selectCampus = (id: DfwCampusId) => {
    const next = DFW_CAMPUSES[id];
    setCampusId(id);
    setGrade(next.defaultGrade);
    setUnitId(getUnitsForGrade(next.defaultGrade)[0].id);
    setTrack(next.defaultTrack);
    setEslMode(next.defaultEsl);
    setShowKey(false);
    setWordWallOpen(false);
  };

  const handleGradeChange = (g: MiddleGradeId) => {
    setGrade(g);
    const units = getUnitsForGrade(g);
    if (units[0]) setUnitId(units[0].id);
  };

  const gradeUnits = useMemo(() => getUnitsForGrade(grade), [grade]);
  const packet = useMemo(
    () => generateMiddlePacket(campusId, unitId, track, seed),
    [campusId, unitId, track, seed]
  );

  const trackMeta = TRACKS[track];
  const roster = campus.calibratedRoster;

  const handlePrint = (withKey: boolean) => {
    setShowKey(withKey);
    setTimeout(() => window.print(), 60);
  };

  return (
    <div className="dfw-shell">
      {/* Calm Hero */}
      {lockedCampus ? (
        <section className="hero-intro no-print">
          <p className="eyebrow">
            {campus.district} · {campus.city} · Texas TEKS Verified Studio
          </p>
          <h1 className="hero-title">
            {campus.schoolName} <em>Studio.</em>
          </h1>
          <p className="hero-lede">
            Prepared specifically for the {campus.mascot} ({campus.curriculum}) — calibrated from public TEA data with zero student PII across Grades 6–8 &amp; Algebra I.
          </p>
        </section>
      ) : (
        <>
          <section className="hero-intro no-print">
            <p className="eyebrow">DFW Middle School Proof of Concept · Real Public TEA Profiles</p>
            <h1 className="hero-title">
              Three real DFW schools. One <em>verified</em> studio.
            </h1>
            <p className="hero-lede">
              From East Dallas Title I to suburban Richardson to A-rated Allen ISD — calibrated from public TEA campus data with zero student PII, mapped directly to Texas STAAR Readiness TEKS (Grades 6–8 &amp; Algebra I).
            </p>
          </section>

          {/* 3-Campus Selector Triptych */}
          <section className="campus-triptych no-print" aria-label="DFW proof-of-concept schools">
            {DFW_CAMPUS_LIST.map((c) => {
              const active = c.id === campusId;
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`campus-card ${active ? 'active' : ''}`}
                  onClick={() => selectCampus(c.id)}
                  aria-pressed={active}
                >
                  <span className="campus-tier">{c.tierLabel}</span>
                  <strong className="campus-name">{c.schoolName}</strong>
                  <span className="campus-dist">
                    {c.district} · {c.mascot} · {c.gradesServed}
                  </span>
                  <div className="campus-stats-row">
                    <span>
                      <b>~{c.enrollment.toLocaleString()}</b> students
                    </span>
                    <span>
                      <b>{c.emergentBilingualPct}%</b> EB/ESL
                    </span>
                    <span>
                      <b>{c.staarMathProficiencyPct}%</b> STAAR Math
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
        </>
      )}

      {/* Active Campus Sub-Nav */}
      <section className="campus-bar no-print">
        <div>
          <span className="micro-label">Active Campus Studio · {campus.district}</span>
          <h2 className="sheet-title">{campus.schoolName}</h2>
          <p className="quiet-note">
            {campus.curriculum} · {campus.teaRating}
          </p>
        </div>

        <div className="pill-row" role="tablist" aria-label="Campus view tabs">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'studio'}
            className={`soft-pill ${subTab === 'studio' ? 'active' : ''}`}
            onClick={() => setSubTab('studio')}
          >
            Teacher Studio (TEKS)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'principal'}
            className={`soft-pill ${subTab === 'principal' ? 'active' : ''}`}
            onClick={() => setSubTab('principal')}
          >
            Principal Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'rotations'}
            className={`soft-pill ${subTab === 'rotations' ? 'active' : ''}`}
            onClick={() => setSubTab('rotations')}
          >
            Calibrated Small Groups
          </button>
        </div>
      </section>

      {/* TAB 1: TEACHER LESSON STUDIO (TEXAS TEKS) */}
      {subTab === 'studio' && (
        <>
          <section className="vellum-bar no-print" aria-label="Texas TEKS controls">
            <div className="bar-primary dfw-bar-grid">
              <div className="bar-field">
                <span className="micro-label">Middle School Course</span>
                <div className="pill-row">
                  {(['g6', 'g7', 'g8', 'alg1'] as MiddleGradeId[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`soft-pill ${grade === g ? 'active' : ''}`}
                      onClick={() => handleGradeChange(g)}
                    >
                      {MIDDLE_GRADE_LABELS[g].short}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bar-field">
                <label htmlFor="teks-unit-select" className="micro-label">
                  Texas STAAR Readiness TEKS Unit
                </label>
                <select
                  id="teks-unit-select"
                  className="soft-select"
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                >
                  {gradeUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.teksCode}: {u.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bar-field">
                <span className="micro-label">Language Support</span>
                <div className="pill-row">
                  <button
                    type="button"
                    className={`soft-pill ${eslMode === 'off' ? 'active' : ''}`}
                    onClick={() => setEslMode('off')}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className={`soft-pill ${eslMode === 'bilingual' ? 'active' : ''}`}
                    onClick={() => setEslMode('bilingual')}
                  >
                    Bilingual EN + ES
                  </button>
                  <button
                    type="button"
                    className={`soft-pill ${eslMode === 'visual_esl' ? 'active' : ''}`}
                    onClick={() => setEslMode('visual_esl')}
                  >
                    Simple Visual
                  </button>
                </div>
              </div>
            </div>

            <div className="bar-utility">
              <div className="utility-left">
                <span className="inline-label">Champion Track:</span>
                <div className="pill-row">
                  {(['trailblazer', 'explorer', 'pathfinder'] as TrackId[]).map((id) => {
                    const m = TRACKS[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        className={`soft-pill ${track === id ? 'active' : ''}`}
                        onClick={() => setTrack(id)}
                      >
                        <TrackIcon shape={m.badgeShape} size={12} />
                        <span>{m.studentName}</span>
                      </button>
                    );
                  })}
                </div>
                <button type="button" className="text-action" onClick={() => setSeed((s) => s + 1)}>
                  Fresh Numbers
                </button>
                <button
                  type="button"
                  className={`text-action ${showKey ? 'is-on' : ''}`}
                  onClick={() => setShowKey((prev) => !prev)}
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

          <article className="worksheet-sheet" aria-label="Texas TEKS student sheet">
            <header className="sheet-header">
              <div>
                <div className="sheet-kicker">
                  <TrackIcon shape={trackMeta.badgeShape} size={14} />
                  <span>
                    {campus.mascot} · {trackMeta.studentName} Mission · {MIDDLE_GRADE_LABELS[grade].short}
                  </span>
                </div>
                <h2 className="sheet-title">
                  {packet.unit.teksCode}: {packet.unit.shortTitle}
                </h2>
                <p className="sheet-big-idea">{packet.unit.bigIdea}</p>
              </div>

              <div className="sheet-student-meta">
                <div className="print-only name-lines">
                  <div>Name: ______________________________</div>
                  <div>Period: _____ &nbsp; Date: _____________</div>
                </div>
                <div className="no-print meta-right">
                  <span className="ccss-tag">{packet.unit.staarCategory}</span>
                  <span className="verified-note">Verified · {packet.receipt.receiptId}</span>
                </div>
              </div>
            </header>

            {eslMode !== 'off' && (
              <section className="esl-drawer" aria-label="TEKS math word wall">
                <div className="esl-drawer-bar no-print">
                  <div>
                    <strong className="drawer-title">
                      {eslMode === 'bilingual'
                        ? 'TEKS Word Wall · Vocabulario Académico (EN / ES)'
                        : 'Visual TEKS Word Wall & Talk Frames'}
                    </strong>
                    <span className="drawer-sub">
                      {packet.unit.vocab.length} academic terms · {packet.unit.sentenceFrames.length} sentence frames
                    </span>
                  </div>
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => setWordWallOpen((o) => !o)}
                  >
                    {wordWallOpen ? 'Hide Word Wall' : 'Preview Word Wall'}
                  </button>
                </div>

                <div className={`esl-companion ${wordWallOpen ? 'is-open' : 'is-collapsed'}`}>
                  <div className="esl-col">
                    <div className="micro-label">TEKS Academic Vocabulary</div>
                    <div className="vocab-grid">
                      {packet.unit.vocab.map((v) => (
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
                    <div className="micro-label">Academic Math Talk Frames</div>
                    {packet.unit.sentenceFrames.map((f, i) => (
                      <div key={i} className="frame-item">
                        <p>{f.en}</p>
                        {eslMode === 'bilingual' && <p className="es-copy">{f.es}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section className="problems-grid">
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
                    <span>Show your reasoning:</span>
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
                        <strong>STAAR Watch-For:</strong> {p.misconception}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </section>

            <footer className="champion-reflection">
              <div>
                <span className="micro-label">Student Confidence Check</span>
                <p className="reflection-q">
                  Circle one: &nbsp; Still Building &nbsp;·&nbsp; Solid Mastery &nbsp;·&nbsp; Ready to Coach a Peer
                </p>
              </div>
              <div className="praise-note no-print">
                <span className="micro-label">Teacher Growth-Mindset Praise</span>
                <p>“{packet.unit.praise[track]}”</p>
              </div>
            </footer>
          </article>
        </>
      )}

      {/* TAB 2: PRINCIPAL CAMPUS BRIEF */}
      {subTab === 'principal' && (
        <section className="principal-panel" aria-label="Principal campus overview">
          <div className="principal-kpis">
            <div className="kpi-vellum">
              <span className="micro-label">Campus Enrollment</span>
              <strong>~{campus.enrollment.toLocaleString()}</strong>
              <span className="quiet-note">{campus.gradesServed}</span>
            </div>
            <div className="kpi-vellum">
              <span className="micro-label">Emergent Bilingual</span>
              <strong>{campus.emergentBilingualPct}%</strong>
              <span className="quiet-note">Independent EN/ES on every track</span>
            </div>
            <div className="kpi-vellum">
              <span className="micro-label">Economically Disadv.</span>
              <strong>{campus.econDisadvPct}%</strong>
              <span className="quiet-note">{campus.teaRating}</span>
            </div>
            <div className="kpi-vellum">
              <span className="micro-label">STAAR Math Baseline</span>
              <strong>{campus.staarMathProficiencyPct}%</strong>
              <span className="quiet-note">Grade-level proficiency</span>
            </div>
          </div>

          <div className="principal-grid">
            <div className="receipt-card">
              <span className="micro-label">Campus Improvement Goal</span>
              <h3 className="sub-title">{campus.schoolName}</h3>
              <p className="principal-copy">{campus.principalGoal}</p>
              <div className="principal-meta-line">
                <span>Adopted Curriculum:</span>
                <strong>{campus.curriculum}</strong>
              </div>
              <div className="principal-meta-line">
                <span>Funding Pathway:</span>
                <strong>{campus.fundingFit}</strong>
              </div>
            </div>

            <div className="receipt-card">
              <span className="micro-label">Why FORSETI LEVEL Fits This Building</span>
              <h3 className="sub-title">Zero Stigma · Zero Hallucinated Math</h3>
              <p className="principal-copy">{campus.whyForsetiLevel}</p>
              <p className="quiet-note" style={{ marginTop: 12 }}>
                {campus.dataSourceNote}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: CALIBRATED SMALL-GROUP ROTATIONS */}
      {subTab === 'rotations' && (
        <section className="principal-panel" aria-label="Calibrated middle school rotations">
          <div className="station-header">
            <div>
              <span className="micro-label">
                Pre-Calibrated for {campus.schoolName} ({campus.emergentBilingualPct}% EB · {campus.staarMathProficiencyPct}% STAAR Math)
              </span>
              <h3 className="sheet-title">
                Typical 26-Student Period: {roster.trailblazers} Trailblazers · {roster.explorers} Explorers · {roster.pathfinders} Pathfinders ({roster.eslLearners} EB/ESL)
              </h3>
            </div>
            <button type="button" className="soft-btn no-print" onClick={() => window.print()}>
              Print Rotation Guide
            </button>
          </div>

          <div className="rotation-grid">
            <div className="rotation-card">
              <div className="rotation-top">
                <strong>Warm-Up Launch (Whole Period)</strong>
                <span className="ccss-tag">8 min</span>
              </div>
              <p className="principal-copy">
                Project {packet.unit.teksCode} Solve &amp; Share set in {campus.campusStorySettingEn}. Introduce 2 Spanish/English academic cognates aloud so all {roster.eslLearners} Emergent Bilingual students enter with full conceptual access.
              </p>
            </div>
            <div className="rotation-card">
              <div className="rotation-top">
                <strong>Small-Group Teacher Table</strong>
                <span className="ccss-tag">18 min</span>
              </div>
              <p className="principal-copy">
                Pull {roster.trailblazers} Trailblazers first for concrete visual modeling and prerequisite confidence wins, while {roster.explorers} Explorers run STAAR Readiness core practice and {roster.pathfinders} Pathfinders tackle EOC stretch proofs.
              </p>
            </div>
            <div className="rotation-card">
              <div className="rotation-top">
                <strong>Bilingual Peer Discourse</strong>
                <span className="ccss-tag">14 min</span>
              </div>
              <p className="principal-copy">
                Mixed-track partner explanation using the printed academic talk frame: “{packet.unit.sentenceFrames[0]?.en}” — building true STAAR justification skills across every learner.
              </p>
            </div>
            <div className="rotation-card">
              <div className="rotation-top">
                <strong>Verified Exit Ticket &amp; Shout-Outs</strong>
                <span className="ccss-tag">10 min</span>
              </div>
              <p className="principal-copy">
                1-question verified {packet.unit.teksCode} check followed by one specific growth-mindset Champion shout-out per track.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
