import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { ENVISION_TOPICS, type TrackId } from './engine/envisionCatalog';
import { DFW_CAMPUS_LIST } from './engine/dfwCampuses';
import { generateMiddlePacket, TEKS_MIDDLE_UNITS } from './engine/teksMiddleEngine';
import {
  addFrac,
  checkStudentAnswer,
  formatFrac,
  generateVerifiedPacket,
  subFrac,
} from './engine/mathEngine';

function unlockWith(passkey: string) {
  const input = screen.getByLabelText(/Studio passkey/i);
  fireEvent.change(input, { target: { value: passkey } });
  fireEvent.click(screen.getByRole('button', { name: /Enter Studio/i }));
}

describe('FORSETI LEVEL — Scoped Home Gate, enVision Grade 5 & DFW Middle Schools', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it('deterministically verifies all 16 enVision Grade 5 topics across all 3 equal-status tracks (192 problems)', () => {
    const tracks: TrackId[] = ['trailblazer', 'explorer', 'pathfinder'];
    let totalChecked = 0;

    for (const topic of ENVISION_TOPICS) {
      for (const track of tracks) {
        const packet = generateVerifiedPacket(topic.id, track, 'bakery', 1);
        expect(packet.receipt.allVerified).toBe(true);
        expect(packet.problems.length).toBe(4);
        for (const p of packet.problems) {
          expect(p.verified).toBe(true);
          expect(p.promptEn.length).toBeGreaterThan(10);
          expect(p.promptEs.length).toBeGreaterThan(10);
          expect(p.acceptedAnswers.length).toBeGreaterThan(0);
          expect(checkStudentAnswer(p, p.answerDisplay)).toBe(true);
          totalChecked += 1;
        }
      }
    }
    expect(totalChecked).toBe(192);
  });

  it('verifies all 16 Texas TEKS Middle School units across all 3 DFW campuses & 3 tracks (576 verified problems)', () => {
    const tracks: TrackId[] = ['trailblazer', 'explorer', 'pathfinder'];
    let count = 0;
    for (const campus of DFW_CAMPUS_LIST) {
      for (const unit of TEKS_MIDDLE_UNITS) {
        for (const track of tracks) {
          const pkt = generateMiddlePacket(campus.id, unit.id, track, 1);
          expect(pkt.receipt.allVerified).toBe(true);
          expect(pkt.problems.length).toBe(4);
          for (const p of pkt.problems) {
            expect(p.verified).toBe(true);
            expect(checkStudentAnswer(p, p.answerDisplay)).toBe(true);
            count += 1;
          }
        }
      }
    }
    expect(count).toBe(576);
  });

  it('computes exact rational fraction arithmetic with zero floating-point drift', () => {
    expect(formatFrac(addFrac({ n: 1, d: 2 }, { n: 1, d: 3 }))).toBe('5/6');
    expect(formatFrac(subFrac({ n: 7, d: 3 }, { n: 3, d: 4 }))).toBe('1 7/12');
    expect(formatFrac(addFrac({ n: 5, d: 4 }, { n: 5, d: 6 }))).toBe('2 1/12');
  });

  it('scopes the Home Gate strictly: enVision passkey sees ONLY Grade 5 and hides DFW Middle Schools', () => {
    render(<App />);
    expect(screen.getByLabelText(/Studio passkey/i)).toBeTruthy();

    // Wrong passkey shows gentle alert
    unlockWith('wrongkey');
    expect(screen.getByRole('alert')).toBeTruthy();

    // enVision passkey opens ONLY Grade 5 enVision
    unlockWith('champions');
    expect(screen.getByText(/Topic 7: Add & Subtract Fractions/i)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /DFW Middle Schools/i })).toBeNull();

    // Switch track & reveal verified Teacher Key
    fireEvent.click(screen.getByRole('tab', { name: /Trailblazers/i }));
    expect(screen.getByText(/Trailblazers Mission/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Show Teacher Key/i }));
    expect(screen.getAllByText(/Verified Answer:/i).length).toBe(4);
  });

  it('scopes individual DFW school passkeys strictly to their own building and DFW passkey to all 3', () => {
    render(<App />);
    unlockWith('curtis');
    expect(screen.getAllByText(/Walter & Lois Curtis Middle School/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/W\.H\. Gaston Middle School/i)).toBeNull();
    expect(screen.queryByRole('button', { name: /Lesson Studio/i })).toBeNull();

    // Switch back to Home and unlock all 3 DFW campuses
    fireEvent.click(screen.getByRole('button', { name: /Home \/ Switch/i }));
    unlockWith('dfw');
    expect(screen.getByText(/Three real DFW schools/i)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Lesson Studio/i })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Apollo Junior High School/i }));
    expect(screen.getByText(/Savvas Texas TEKS/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Walter & Lois Curtis Middle School/i }));
    fireEvent.click(screen.getByRole('tab', { name: /Principal Overview/i }));
    expect(screen.getAllByText(/TEA A-Rated · Mathematics Distinction/i).length).toBeGreaterThan(0);
  });

  it('unlocks Champion Mastery Certificate in Student Mode and walks all 6 Guided Tour steps under Founder passkey', () => {
    render(<App />);
    unlockWith('forseti');

    // Founder sees BOTH enVision Grade 5 and DFW Middle Schools
    expect(screen.getByRole('button', { name: /DFW Middle Schools/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Lesson Studio/i })).toBeTruthy();

    // Guided Tour walks all 6 steps
    fireEvent.click(screen.getByRole('button', { name: /^Take a Tour$/i }));
    expect(screen.getByTestId('guided-tour-card')).toBeTruthy();
    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    }
    expect(screen.getByText(/Step 6 of 6/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Finish Tour/i }));

    // Student Mode certificate unlock
    fireEvent.click(screen.getByRole('button', { name: /Student Mode/i }));
    const packet = generateVerifiedPacket(7, 'explorer', 'bakery', 1);
    const inputs = screen.getAllByPlaceholderText(/Type answer/i);
    const checkButtons = screen.getAllByRole('button', { name: /^Check$/i });
    packet.problems.forEach((p, idx) => {
      fireEvent.change(inputs[idx], { target: { value: p.answerDisplay } });
      fireEvent.click(checkButtons[idx]);
    });
    expect(screen.getByTestId('champion-certificate')).toBeTruthy();
  });
});
