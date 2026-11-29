import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface TourStep {
  id: string;
  kicker: string;
  title: string;
  body: string;
  audioSrc: string;
  targetSelector?: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 'topics',
    kicker: 'Step 1 of 6 · Your Textbook',
    title: 'All 16 enVision Grade 5 topics, ready.',
    body: 'Choose whichever Savvas enVision Mathematics Common Core unit you are teaching this week — from Place Value (Topic 1) through 2D Figures (Topic 16).',
    audioSrc: './audio/tour-step-1.mp3',
    targetSelector: '[data-tour="topic-select"]',
  },
  {
    id: 'tracks',
    kicker: 'Step 2 of 6 · Zero Stigma',
    title: 'Same story, three equal-status tracks.',
    body: 'Trailblazers (Grade 2–3 bridge), Explorers (Grade 5 core), and Pathfinders (Grade 6–7 stretch) all share the exact same classroom theme. Grade levels are never printed on student handouts.',
    audioSrc: './audio/tour-step-2.mp3',
    targetSelector: '[data-tour="champion-tracks"]',
  },
  {
    id: 'esl',
    kicker: 'Step 3 of 6 · Multilingual Support',
    title: 'Bilingual & ESL works on any track.',
    body: 'Because an ESL learner can be a 7th-grade math thinker or need a 2nd-grade bridge, toggle Bilingual EN + ES or Simple Visual on any track for Spanish translations, math cognates, and sentence frames.',
    audioSrc: './audio/tour-step-3.mp3',
    targetSelector: '[data-tour="word-wall"]',
  },
  {
    id: 'verify-print',
    kicker: 'Step 4 of 6 · Exact Math & Printouts',
    title: 'Verified answers, copier-ready in one click.',
    body: 'OMNIS checks every fraction and decimal deterministically so zero AI math errors ever reach your class. Use Fresh Numbers for unlimited sets, Show Teacher Key for your desk, or Print Student Sheet for clean black-on-white copies.',
    audioSrc: './audio/tour-step-4.mp3',
    targetSelector: '[data-tour="print-actions"]',
  },
  {
    id: 'stations',
    kicker: 'Step 5 of 6 · Small-Group Rotations',
    title: 'An instant 60-minute math block plan.',
    body: 'Dial in your real class numbers across tracks and ESL learners to generate a 3-station rotation schedule plus growth-mindset Champion praise scripts.',
    audioSrc: './audio/tour-step-5.mp3',
    targetSelector: '[data-tour="station-plan"]',
  },
  {
    id: 'student',
    kicker: 'Step 6 of 6 · Student Champion Mode',
    title: 'Joyful practice with zero red-X shame.',
    body: 'Hand an iPad or Chromebook to any learner: warm step-by-step tips, a one-tap Español toggle, and a printable Champion Mastery Certificate when they finish.',
    audioSrc: './audio/tour-step-6.mp3',
    targetSelector: '[data-tour="student-banner"]',
  },
];

interface ArrowGeometry {
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  endX: number;
  endY: number;
}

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

  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [arrow, setArrow] = useState<ArrowGeometry | null>(null);

  const cardRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore jsdom or interrupted audio errors
      }
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis errors
      }
    }
    setIsSpeaking(false);
  }, []);

  const speakStep = useCallback(
    (targetStep: TourStep) => {
      stopAudio();
      if (!voiceEnabled) return;
      if (typeof Audio === 'undefined') return;

      try {
        const audio = new Audio(targetStep.audioSrc);
        audioRef.current = audio;
        audio.onplay = () => setIsSpeaking(true);
        audio.onended = () => setIsSpeaking(false);
        audio.onerror = () => {
          setIsSpeaking(false);
          // Graceful browser speech fallback if audio asset is unavailable
          if (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
            try {
              const utter = new SpeechSynthesisUtterance(`${targetStep.title} ${targetStep.body}`);
              utter.rate = 0.98;
              utter.onstart = () => setIsSpeaking(true);
              utter.onend = () => setIsSpeaking(false);
              window.speechSynthesis.speak(utter);
            } catch {
              // Ignore fallback errors
            }
          }
        };
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            setIsSpeaking(false);
          });
        }
      } catch {
        setIsSpeaking(false);
      }
    },
    [stopAudio, voiceEnabled]
  );

  const computeArrow = useCallback(() => {
    if (!active || !step.targetSelector || !cardRef.current) {
      setArrow(null);
      return;
    }
    const target = document.querySelector(step.targetSelector);
    if (!target) {
      setArrow(null);
      return;
    }
    const tRect = target.getBoundingClientRect();
    const cRect = cardRef.current.getBoundingClientRect();
    if (tRect.width === 0 || tRect.height === 0 || cRect.width === 0) {
      setArrow(null);
      return;
    }

    const tCenterX = tRect.left + tRect.width / 2;
    const tCenterY = tRect.top + tRect.height / 2;

    // Pick a clean anchor on the Tour Card (top or left edge facing the target)
    let startX = cRect.left + 28;
    let startY = cRect.top;
    if (tCenterY > cRect.top - 10) {
      startX = cRect.left;
      startY = cRect.top + cRect.height * 0.45;
    } else if (tCenterX > cRect.left + cRect.width * 0.35) {
      startX = cRect.left + cRect.width * 0.5;
      startY = cRect.top;
    }

    // Pick the cleanest target landing point (bottom edge if target is above card, right edge if to the left)
    let endX = Math.min(Math.max(tCenterX, tRect.left + 28), tRect.right - 28);
    let endY = tRect.bottom + 8;

    if (tRect.bottom > cRect.top - 24 && tRect.right < cRect.left - 24) {
      endX = tRect.right + 10;
      endY = Math.min(Math.max(tCenterY, tRect.top + 24), tRect.bottom - 24);
    } else if (tRect.top > cRect.bottom) {
      endX = tCenterX;
      endY = tRect.top - 10;
    }

    // Gentle upward/outward quadratic curve for hand-drawn editorial grace
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;
    const dx = endX - startX;
    const dy = endY - startY;
    const bend = Math.min(95, Math.hypot(dx, dy) * 0.24);
    const ctrlX = midX + (dx >= 0 ? -bend * 0.35 : bend * 0.45);
    const ctrlY = midY - bend * 0.55;

    setArrow({ startX, startY, ctrlX, ctrlY, endX, endY });
  }, [active, step.targetSelector]);

  useEffect(() => {
    if (!active) {
      stopAudio();
      setArrow(null);
      return;
    }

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

    speakStep(step);

    // Compute arrow immediately and after smooth scroll settles
    const t1 = window.setTimeout(computeArrow, 60);
    const t2 = window.setTimeout(computeArrow, 420);
    window.addEventListener('scroll', computeArrow, true);
    window.addEventListener('resize', computeArrow);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopAudio();
        onClose();
      }
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft' && !isFirst) onPrev();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('scroll', computeArrow, true);
      window.removeEventListener('resize', computeArrow);
      window.removeEventListener('keydown', onKeyDown);
      document.querySelectorAll('.tour-spotlight').forEach((el) => el.classList.remove('tour-spotlight'));
    };
  }, [active, step, isFirst, onClose, onNext, onPrev, speakStep, stopAudio, computeArrow]);

  useEffect(() => () => stopAudio(), [stopAudio]);

  const handleToggleVoice = () => {
    if (voiceEnabled) {
      stopAudio();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
    }
  };

  if (!active && !showWelcomeNudge) return null;

  if (!active && showWelcomeNudge) {
    return (
      <aside className="tour-nudge no-print" role="region" aria-label="Guided tour invitation">
        <div className="nudge-copy">
          <span className="nudge-kicker">Welcome to FORSETI LEVEL</span>
          <p>New here? Take a calm 1-minute narrated walk through your Grade 5 studio.</p>
        </div>
        <div className="nudge-actions">
          <button type="button" className="text-action" onClick={onDismissNudge}>
            Not now
          </button>
          <button type="button" className="pine-btn" onClick={onStart}>
            Start Voice Tour
          </button>
        </div>
      </aside>
    );
  }

  return (
    <>
      {arrow && (
        <svg
          className="tour-arrow-layer no-print"
          aria-hidden="true"
          data-testid="tour-pointer-arrow"
        >
          <defs>
            <marker
              id="tour-arrowhead"
              viewBox="0 0 12 12"
              refX="9"
              refY="6"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1.5 L 10.5 6 L 1 10.5 L 3.4 6 Z"
                fill="#a64f33"
              />
            </marker>
          </defs>

          {/* Soft cream paper halo so arrow stays legible over any card */}
          <path
            d={`M ${arrow.startX} ${arrow.startY} Q ${arrow.ctrlX} ${arrow.ctrlY} ${arrow.endX} ${arrow.endY}`}
            fill="none"
            stroke="rgba(253, 250, 244, 0.88)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Hand-inked terracotta pointer arc */}
          <path
            d={`M ${arrow.startX} ${arrow.startY} Q ${arrow.ctrlX} ${arrow.ctrlY} ${arrow.endX} ${arrow.endY}`}
            fill="none"
            stroke="#a64f33"
            strokeWidth="2.4"
            strokeLinecap="round"
            markerEnd="url(#tour-arrowhead)"
          />

          {/* Gentle anchor dot at start and soft halo at destination */}
          <circle cx={arrow.startX} cy={arrow.startY} r="4" fill="#23483e" />
          <circle cx={arrow.endX} cy={arrow.endY} r="7" fill="rgba(166, 79, 51, 0.18)" />
        </svg>
      )}

      <aside
        ref={cardRef}
        className="tour-card no-print"
        role="dialog"
        aria-modal="false"
        aria-label="Guided Studio Tour"
        data-testid="guided-tour-card"
      >
        <div className="tour-top">
          <span className="tour-kicker">{step.kicker}</span>
          <div className="tour-top-actions">
            <button
              type="button"
              className={`tour-voice-btn ${voiceEnabled ? 'on' : ''}`}
              onClick={handleToggleVoice}
              aria-label={voiceEnabled ? 'Mute voice guide' : 'Turn on voice guide'}
            >
              <span className={`voice-wave ${isSpeaking ? 'active' : ''}`} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>{voiceEnabled ? (isSpeaking ? 'Speaking' : 'Voice On') : 'Muted'}</span>
            </button>
            {voiceEnabled && (
              <button
                type="button"
                className="tour-close"
                onClick={() => speakStep(step)}
                aria-label="Replay step voice"
              >
                Replay
              </button>
            )}
            <button
              type="button"
              className="tour-close"
              onClick={() => {
                stopAudio();
                onClose();
              }}
              aria-label="Close guided tour"
            >
              Close
            </button>
          </div>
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
    </>
  );
};
