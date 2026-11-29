import React, { useEffect } from 'react';

export interface TourStep {
  id: string;
  kicker: string;
  title: string;
  body: string;
  targetSelector?: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 'topics',
    kicker: 'Step 1 of 6 · Your Textbook',
    title: 'All 16 enVision Grade 5 topics, ready.',
    body: 'Choose whichever Savvas enVision Mathematics Common Core unit you are teaching this week — from Place Value (Topic 1) through 2D Figures (Topic 16).',
    targetSelector: '[data-tour="topic-select"]',
  },
  {
    id: 'tracks',
    kicker: 'Step 2 of 6 · Zero Stigma',
    title: 'Same story, three equal-status tracks.',
    body: 'Trailblazers (Grade 2–3 bridge), Explorers (Grade 5 core), and Pathfinders (Grade 6–7 stretch) all share the exact same classroom theme. Grade levels are never printed on student handouts.',
    targetSelector: '[data-tour="champion-tracks"]',
  },
  {
    id: 'esl',
    kicker: 'Step 3 of 6 · Multilingual Support',
    title: 'Bilingual & ESL works on any track.',
    body: 'Because an ESL learner can be a 7th-grade math thinker or need a 2nd-grade bridge, toggle Bilingual EN + ES or Simple Visual on any track for Spanish translations, math cognates, and sentence frames.',
    targetSelector: '[data-tour="word-wall"]',
  },
  {
    id: 'verify-print',
    kicker: 'Step 4 of 6 · Exact Math & Printouts',
    title: 'Verified answers, copier-ready in one click.',
    body: 'OMNIS checks every fraction and decimal deterministically so zero AI math errors ever reach your class. Use Fresh Numbers for unlimited sets, Show Teacher Key for your desk, or Print Student Sheet for clean black-on-white copies.',
    targetSelector: '[data-tour="print-actions"]',
  },
  {
    id: 'stations',
    kicker: 'Step 5 of 6 · Small-Group Rotations',
    title: 'An instant 60-minute math block plan.',
    body: 'Dial in your real class numbers across tracks and ESL learners to generate a 3-station rotation schedule plus growth-mindset Champion praise scripts.',
    targetSelector: '[data-tour="station-plan"]',
  },
  {
    id: 'student',
    kicker: 'Step 6 of 6 · Student Champion Mode',
    title: 'Joyful practice with zero red-X shame.',
    body: 'Hand an iPad or Chromebook to any learner: warm step-by-step tips, a one-tap Español toggle, and a printable Champion Mastery Certificate when they finish.',
    targetSelector: '[data-tour="student-banner"]',
  },
];

interface GuidedTourProps {
  active: boolean;
  stepIndex: number;
  showWelcomeNudge: boolean;
  onStart: () => void;
  onDismissNudge: () => void;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}

export const GuidedTour: React.FC<GuidedTourProps> = ({
  active,
  stepIndex,
  showWelcomeNudge,
  onStart,
  onDismissNudge,
  onNext,
  onPrev,
  onClose,
}) => {
  const step = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  useEffect(() => {
    if (!active) return;

    const highlighted = document.querySelectorAll('.tour-spotlight');
    highlighted.forEach((el) => el.classList.remove('tour-spotlight'));

    if (step.targetSelector) {
      const target = document.querySelector(step.targetSelector);
      if (target) {
        target.classList.add('tour-spotlight');
        if (typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft' && !isFirst) onPrev();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.querySelectorAll('.tour-spotlight').forEach((el) => el.classList.remove('tour-spotlight'));
    };
  }, [active, stepIndex, step.targetSelector, isFirst, onClose, onNext, onPrev]);

  if (!active && !showWelcomeNudge) return null;

  if (!active && showWelcomeNudge) {
    return (
      <aside className="tour-nudge no-print" role="region" aria-label="Guided tour invitation">
        <div className="nudge-copy">
          <span className="nudge-kicker">Welcome to OMNIS Champions</span>
          <p>New here? Take a calm 1-minute walk through your Grade 5 studio.</p>
        </div>
        <div className="nudge-actions">
          <button type="button" className="text-action" onClick={onDismissNudge}>
            Not now
          </button>
          <button type="button" className="pine-btn" onClick={onStart}>
            Start Tour
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="tour-card no-print"
      role="dialog"
      aria-modal="false"
      aria-label="Guided Studio Tour"
      data-testid="guided-tour-card"
    >
      <div className="tour-top">
        <span className="tour-kicker">{step.kicker}</span>
        <button type="button" className="tour-close" onClick={onClose} aria-label="Close guided tour">
          Close
        </button>
      </div>

      <h3 className="tour-title">{step.title}</h3>
      <p className="tour-body">{step.body}</p>

      <div className="tour-footer">
        <div className="tour-dots" aria-hidden="true">
          {TOUR_STEPS.map((s, idx) => (
            <span
              key={s.id}
              className={`tour-dot ${idx === stepIndex ? 'active' : idx < stepIndex ? 'done' : ''}`}
            />
          ))}
        </div>

        <div className="tour-nav">
          {!isFirst && (
            <button type="button" className="soft-btn" onClick={onPrev}>
              Back
            </button>
          )}
          <button type="button" className="pine-btn" onClick={onNext}>
            {isLast ? 'Finish Tour' : 'Next'}
          </button>
        </div>
      </div>
    </aside>
  );
};
