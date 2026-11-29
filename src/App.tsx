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
import { HomeGateView } from './components/HomeGateView';
import { GuidedTour, TOUR_STEPS } from './components/GuidedTour';
import type { DfwCampusId } from './engine/dfwCampuses';
import {
  getSessionByScope,
  resolvePasskey,
  type AccessScopeId,
  type AccessSession,
} from './engine/accessGate';

type ViewId = 'builder' | 'stations' | 'student' | 'omnis' | 'dfw';

const TOUR_STORAGE_KEY = 'omnis_champions_tour_seen_v1';
const SESSION_STORAGE_KEY = 'forseti_level_scope_v1';

function loadInitialSession(): AccessSession | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const keyParam = params.get('key');
  if (keyParam) {
    const matched = resolvePasskey(keyParam);
    if (matched) return matched;
  }
  try {
    const saved = window.sessionStorage.getItem(SESSION_STORAGE_KEY) as AccessScopeId | null;
    if (saved) return getSessionByScope(saved);
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

export const App: React.FC = () => {
  const [session, setSession] = useState<AccessSession | null>(() => loadInitialSession());
  const [view, setView] = useState<ViewId>(() => {
    const init = loadInitialSession();
    if (init && !init.canSeeEnvision5 && init.canSeeDfw) return 'dfw';
    return 'builder';
  });
  const [dfwCampus, setDfwCampus] = useState<DfwCampusId>(() => {
    const init = loadInitialSession();
    return init?.lockedCampus ?? init?.defaultCampus ?? 'gaston';
  });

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

  const handleUnlock = useCallback((nextSession: AccessSession) => {
    setSession(nextSession);
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, nextSession.scope);
    } catch {
      // Ignore storage restrictions
    }
    if (!nextSession.canSeeEnvision5 && nextSession.canSeeDfw) {
      setView('dfw');
      setDfwCampus(nextSession.lockedCampus ?? nextSession.defaultCampus ?? 'gaston');
      setTourActive(false);
    } else {
      setView('builder');
      if (nextSession.defaultCampus) {
        setDfwCampus(nextSession.defaultCampus);
      }
    }
  }, []);

  const handleSignOut = useCallback(() => {
    setSession(null);
    setTourActive(false);
    setShowKey(false);
    setWordWallOpen(false);
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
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
    if (params.get('tour') === '1' && session?.canSeeEnvision5) {
      startTour();
    }
  }, [session, startTour]);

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
            <span className="brand-note">
              {session ? session.subtitle : 'Verified Classroom Studios'}
            </span>
          </div>

          {session ? (
            <nav className="top-nav" aria-label="Primary navigation">
              {session.canSeeEnvision5 && (
                <>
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
                </>
              )}

              {session.canSeeDfw && session.canSeeEnvision5 && (
                <button
                  type="button"
                  className={`editorial-link ${view === 'dfw' ? 'active' : ''}`}
                  onClick={() => setView('dfw')}
                >
                  DFW Middle Schools
                </button>
              )}

              {session.canSeeEnvision5 && (
                <button
                  type="button"
                  className="tour-trigger-btn"
                  onClick={startTour}
                >
                  Take a Tour
                </button>
              )}

              <button
                type="button"
                className="switch-studio-btn"
                onClick={handleSignOut}
              >
                Home / Switch
              </button>
            </nav>
          ) : (
            <div className="home-nav-tag">Private Studio Access</div>
          )}
        </header>

        <main className="main-stage">
          {!session ? (
            <HomeGateView onUnlock={handleUnlock} />
          ) : (
            <>
              {session.canSeeEnvision5 && view === 'builder' && (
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

              {session.canSeeEnvision5 && view === 'stations' && (
                <StationPlanView
                  topicId={topicId}
                  roster={roster}
                  onChangeRoster={setRoster}
                />
              )}

              {session.canSeeEnvision5 && view === 'student' && (
                <StudentChampionView
                  topicId={topicId}
                  track={track}
                  theme={theme}
                  packet={packet}
                  onChangeTrack={setTrack}
                  onShuffleSeed={() => setSeed((s) => s + 1)}
                />
              )}

              {session.canSeeEnvision5 && view === 'omnis' && (
                <OmnisControlView
                  topicId={topicId}
                  track={track}
                  eslMode={eslMode}
                  theme={theme}
                  packet={packet}
                />
              )}

              {session.canSeeDfw && view === 'dfw' && (
                <DfwShowcaseView
                  initialCampus={dfwCampus}
                  lockedCampus={session.lockedCampus}
                />
              )}
            </>
          )}
        </main>

        <footer className="editorial-footer no-print">
          <span>
            FORSETI LEVEL · Deterministic exact math verification · Zero student PII.
          </span>
        </footer>
      </div>

      {session?.canSeeEnvision5 && (
        <GuidedTour
          active={tourActive}
          stepIndex={tourStep}
          showWelcomeNudge={showWelcomeNudge && view !== 'dfw'}
          onStart={startTour}
          onDismissNudge={markTourSeen}
          onNext={nextTourStep}
          onPrev={prevTourStep}
          onClose={closeTour}
        />
      )}
    </div>
  );
};

export default App;
