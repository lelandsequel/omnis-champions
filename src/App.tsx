import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  type EslMode,
  type ThemeId,
  type TrackId,
} from './engine/envisionCatalog';
import { generateVerifiedPacket } from './engine/mathEngine';
import type { ClassroomRoster } from './engine/classroomTools';
import { LessonBuilderView } from './components/LessonBuilderView';
import { StationPlanView } from './components/StationPlanView';
import { StudentChampionView } from './components/StudentChampionView';
import { OmnisControlView } from './components/OmnisControlView';
import { DfwShowcaseView } from './components/DfwShowcaseView';
import { GuidedTour, TOUR_STEPS } from './components/GuidedTour';
import type { DfwCampusId } from './engine/dfwCampuses';

type ViewId = 'builder' | 'stations' | 'student' | 'omnis' | 'dfw';

const TOUR_STORAGE_KEY = 'omnis_champions_tour_seen_v1';

export const App: React.FC = () => {
  const [view, setView] = useState<ViewId>('builder');
  const [dfwCampus, setDfwCampus] = useState<DfwCampusId>('gaston');
  const [topicId, setTopicId] = useState<number>(7);
  const [track, setTrack] = useState<TrackId>('explorer');
  const [eslMode, setEslMode] = useState<EslMode>('bilingual');
  const [theme, setTheme] = useState<ThemeId>('bakery');
  const [seed, setSeed] = useState<number>(1);
  const [showKey, setShowKey] = useState<boolean>(false);
  const [wordWallOpen, setWordWallOpen] = useState<boolean>(false);
  const [roster, setRoster] = useState<ClassroomRoster>({
    totalStudents: 26,
    trailblazers: 7,
    explorers: 12,
    pathfinders: 7,
    eslLearners: 8,
  });

  const [tourActive, setTourActive] = useState<boolean>(false);
  const [tourStep, setTourStep] = useState<number>(0);
  const [showWelcomeNudge, setShowWelcomeNudge] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(TOUR_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const markTourSeen = useCallback(() => {
    try {
      window.localStorage.setItem(TOUR_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setShowWelcomeNudge(false);
  }, []);

  const applyTourStepState = useCallback((idx: number) => {
    if (idx === 0) {
      setView('builder');
      setShowKey(false);
      setWordWallOpen(false);
    } else if (idx === 1) {
      setView('builder');
      setTrack('trailblazer');
      setShowKey(false);
      setWordWallOpen(false);
    } else if (idx === 2) {
      setView('builder');
      setTrack('explorer');
      setEslMode('bilingual');
      setWordWallOpen(true);
      setShowKey(false);
    } else if (idx === 3) {
      setView('builder');
      setWordWallOpen(false);
      setShowKey(true);
    } else if (idx === 4) {
      setView('stations');
      setShowKey(false);
    } else if (idx === 5) {
      setView('student');
    }
  }, []);

  const startTour = useCallback(() => {
    markTourSeen();
    setTourStep(0);
    setTourActive(true);
    applyTourStepState(0);
  }, [applyTourStepState, markTourSeen]);

  const closeTour = useCallback(() => {
    setTourActive(false);
    setShowKey(false);
    setWordWallOpen(false);
    setView('builder');
  }, []);

  const nextTourStep = useCallback(() => {
    if (tourStep >= TOUR_STEPS.length - 1) {
      closeTour();
      return;
    }
    const next = tourStep + 1;
    setTourStep(next);
    applyTourStepState(next);
  }, [tourStep, applyTourStepState, closeTour]);

  const prevTourStep = useCallback(() => {
    if (tourStep <= 0) return;
    const prev = tourStep - 1;
    setTourStep(prev);
    applyTourStepState(prev);
  }, [tourStep, applyTourStepState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const campusParam = params.get('campus');
    if (campusParam === 'gaston' || campusParam === 'apollo' || campusParam === 'curtis') {
      setDfwCampus(campusParam);
      setView('dfw');
      setShowWelcomeNudge(false);
    } else if (campusParam === 'dfw') {
      setView('dfw');
      setShowWelcomeNudge(false);
    }
    if (params.get('tour') === '1') {
      startTour();
    }
  }, [startTour]);

  const packet = useMemo(
    () => generateVerifiedPacket(topicId, track, theme, seed),
    [topicId, track, theme, seed]
  );

  return (
    <div className="watercolor-scene">
      <img
        src="./watercolor-bg.jpg"
        alt=""
        className="watercolor-bg no-print"
        aria-hidden="true"
      />
      <div className="watercolor-wash no-print" aria-hidden="true" />

      <div className="app-root">
        <header className="site-nav no-print">
          <div className="brand-lockup">
            <span className="wordmark">FORSETI LEVEL</span>
            <span className="brand-note">OMNIS Champions · enVision Grade 5</span>
          </div>

          <nav className="top-nav" aria-label="Primary navigation">
            <button
              type="button"
              className={`editorial-link ${view === 'builder' ? 'active' : ''}`}
              onClick={() => setView('builder')}
            >
              Lesson Studio
            </button>
            <button
              type="button"
              className={`editorial-link ${view === 'stations' ? 'active' : ''}`}
              onClick={() => setView('stations')}
            >
              Small-Group Plan
            </button>
            <button
              type="button"
              className={`editorial-link ${view === 'student' ? 'active' : ''}`}
              onClick={() => setView('student')}
            >
              Student Mode
            </button>
            <button
              type="button"
              className={`editorial-link ${view === 'omnis' ? 'active' : ''}`}
              onClick={() => setView('omnis')}
            >
              OMNIS Control
            </button>
            <button
              type="button"
              className={`editorial-link ${view === 'dfw' ? 'active' : ''}`}
              onClick={() => setView('dfw')}
            >
              DFW Middle Schools
            </button>
            <button
              type="button"
              className="tour-trigger-btn"
              onClick={startTour}
            >
              Take a Tour
            </button>
          </nav>
        </header>

        <main className="main-stage">
          {view === 'builder' && (
            <LessonBuilderView
              topicId={topicId}
              track={track}
              eslMode={eslMode}
              theme={theme}
              packet={packet}
              showKey={showKey}
              wordWallOpen={wordWallOpen}
              onToggleKey={() => setShowKey((prev) => !prev)}
              onSetShowKey={setShowKey}
              onToggleWordWall={() => setWordWallOpen((prev) => !prev)}
              onChangeTopic={setTopicId}
              onChangeTrack={setTrack}
              onChangeEsl={setEslMode}
              onChangeTheme={setTheme}
              onShuffleSeed={() => setSeed((s) => s + 1)}
              onStartTour={startTour}
            />
          )}

          {view === 'stations' && (
            <StationPlanView
              topicId={topicId}
              roster={roster}
              onChangeRoster={setRoster}
            />
          )}

          {view === 'student' && (
            <StudentChampionView
              topicId={topicId}
              track={track}
              theme={theme}
              packet={packet}
              onChangeTrack={setTrack}
              onShuffleSeed={() => setSeed((s) => s + 1)}
            />
          )}

          {view === 'omnis' && (
            <OmnisControlView
              topicId={topicId}
              track={track}
              eslMode={eslMode}
              theme={theme}
              packet={packet}
            />
          )}

          {view === 'dfw' && <DfwShowcaseView initialCampus={dfwCampus} />}
        </main>

        <footer className="editorial-footer no-print">
          <span>Prepared with care on OMNIS · All 16 enVision Mathematics Grade 5 topics verified deterministically.</span>
        </footer>
      </div>

      <GuidedTour
        active={tourActive}
        stepIndex={tourStep}
        showWelcomeNudge={showWelcomeNudge}
        onStart={startTour}
        onDismissNudge={markTourSeen}
        onNext={nextTourStep}
        onPrev={prevTourStep}
        onClose={closeTour}
      />
    </div>
  );
};

export default App;
