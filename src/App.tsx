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
  const [topicId, setTopicId] = useState<number>(7); // Topic 7: Add & Subtract Fractions (classic 5th-grade peak challenge)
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
    <div className="app-root">
      <header className="top-bar no-print">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">O</div>
          <div>
            <div className="brand-name">OMNIS CHAMPIONS</div>
            <div className="brand-sub">enVision Mathematics · Grade 5 Common Core Studio</div>
          </div>
        </div>

        <div className="top-meta">
          <span className="status-chip">
            <span className="status-dot" />
            16 Topics · Exact Math Verified
          </span>
          <button
            type="button"
            className="primary-btn compact"
            onClick={() => setView(view === 'student' ? 'builder' : 'student')}
          >
            {view === 'student' ? 'Teacher Studio' : 'Student Mode'}
          </button>
        </div>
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

      <nav className="bottom-nav no-print" aria-label="Primary navigation">
        <button
          type="button"
          className={`nav-btn ${view === 'builder' ? 'active' : ''}`}
          onClick={() => setView('builder')}
        >
          Lesson Builder
        </button>
        <button
          type="button"
          className={`nav-btn ${view === 'stations' ? 'active' : ''}`}
          onClick={() => setView('stations')}
        >
          Small-Group Plan
        </button>
        <button
          type="button"
          className={`nav-btn ${view === 'student' ? 'active' : ''}`}
          onClick={() => setView('student')}
        >
          Student Mode
        </button>
        <button
          type="button"
          className={`nav-btn ${view === 'omnis' ? 'active' : ''}`}
          onClick={() => setView('omnis')}
        >
          OMNIS Control
        </button>
      </nav>
    </div>
  );
};

export default App;
