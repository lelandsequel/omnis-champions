import React, { useState } from 'react';
import { resolvePasskey, type AccessSession } from '../engine/accessGate';

interface HomeGateViewProps {
  onUnlock: (session: AccessSession) => void;
}

export const HomeGateView: React.FC<HomeGateViewProps> = ({ onUnlock }) => {
  const [passkey, setPasskey] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const match = resolvePasskey(passkey);
    if (!match) {
      setError('We didn’t recognize that studio passkey. Check the spelling or ask your FORSETI LEVEL host.');
      return;
    }
    setError('');
    onUnlock(match);
  };

  return (
    <section className="home-gate" aria-label="FORSETI LEVEL Studio Access">
      <div className="home-gate-inner">
        <p className="eyebrow">FORSETI LEVEL · VERIFIED CLASSROOM STUDIOS</p>
        <h1 className="home-gate-title">
          Every learner feels like a <em>champion.</em>
        </h1>
        <p className="home-gate-lede">
          Calm, zero-stigma differentiated math studios built on deterministic exact arithmetic and independent bilingual support—tailored to your classroom or campus.
        </p>

        <form className="gate-card" onSubmit={handleSubmit} noValidate>
          <label htmlFor="studio-passkey" className="micro-label">
            Studio Passkey
          </label>
          <div className="gate-input-row">
            <input
              id="studio-passkey"
              type="password"
              autoComplete="off"
              className="soft-select gate-input"
              placeholder="Enter your studio passkey"
              value={passkey}
              onChange={(e) => {
                setPasskey(e.target.value);
                if (error) setError('');
              }}
              aria-label="Studio passkey"
            />
            <button type="submit" className="pine-btn gate-submit">
              Enter Studio
            </button>
          </div>
          {error ? (
            <p className="gate-error" role="alert">
              {error}
            </p>
          ) : (
            <p className="quiet-note">
              Your passkey opens only the classroom or campus workspace prepared for you.
            </p>
          )}
        </form>

        <div className="gate-pillars">
          <div className="pillar-item">
            <strong>Exact Math Verified</strong>
            <span>Every fraction, equation, and answer key is proven deterministically—zero AI math errors.</span>
          </div>
          <div className="pillar-item">
            <strong>Same Story, Zero Stigma</strong>
            <span>Bridge, core, and stretch learners share one dignified mission—grade levels never appear on student sheets.</span>
          </div>
          <div className="pillar-item">
            <strong>Bilingual on Any Track</strong>
            <span>English + Spanish cognates and academic talk frames work independently at every rigor level.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
