import React, { useMemo, useState } from 'react';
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

type ViewId = 'builder' | 'stations' | 'student' | 'omnis';

export const App: React.FC = () => {
  const [view, setView] = useState<ViewId>('builder');
  const [topicId, setTopicId] = useState<number>(7);
  const [track, setTrack] = useState<TrackId>('explorer');
  const [eslMode, setEslMode] = useState<EslMode>('bilingual');
  const [theme, setTheme] = useState<ThemeId>('bakery');
  const [seed, setSeed] = useState<number>(1);
  const [roster, setRoster] = useState<ClassroomRoster>({
    totalStudents: 26,
    trailblazers: 7,
    explorers: 12,
    pathfinders: 7,
    eslLearners: 8,
  });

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
            <span className="wordmark">OMNIS CHAMPIONS</span>
            <span className="brand-note">enVision Grade 5</span>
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
              onChangeTopic={setTopicId}
              onChangeTrack={setTrack}
              onChangeEsl={setEslMode}
              onChangeTheme={setTheme}
              onShuffleSeed={() => setSeed((s) => s + 1)}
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
        </main>

        <footer className="editorial-footer no-print">
          <span>Prepared with care on OMNIS · All 16 enVision Mathematics Grade 5 topics verified deterministically.</span>
        </footer>
      </div>
    </div>
  );
};

export default App;
