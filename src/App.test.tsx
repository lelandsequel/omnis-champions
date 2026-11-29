import { describe, expect, it } from 'vitest';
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

describe('OMNIS Champions — enVision Grade 5 Verified Math & Bilingual Studio', () => {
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

  it('computes exact rational fraction arithmetic with zero floating-point drift', () => {
    expect(formatFrac(addFrac({ n: 1, d: 2 }, { n: 1, d: 3 }))).toBe('5/6');
    expect(formatFrac(subFrac({ n: 7, d: 3 }, { n: 3, d: 4 }))).toBe('1 7/12');
    expect(formatFrac(addFrac({ n: 5, d: 4 }, { n: 5, d: 6 }))).toBe('2 1/12');
  });

  it('switches Champion tracks, toggles Bilingual EN+ES overlay, and reveals verified Teacher Answer Key', () => {
    render(<App />);
    expect(screen.getAllByText(/FORSETI LEVEL/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Topic 7: Add & Subtract Fractions/i)).toBeTruthy();
    expect(screen.getAllByText(/Math Word Wall · Vocabulario/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('tab', { name: /Trailblazers/i }));
    expect(screen.getByText(/Trailblazers Mission/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Show Teacher Key/i }));
    expect(screen.getAllByText(/Verified Answer:/i).length).toBe(4);
  });

  it('unlocks Champion Mastery Certificate in zero-stigma Student Mode when all missions are solved', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Student Mode/i })[0]);

    const packet = generateVerifiedPacket(7, 'explorer', 'bakery', 1);
    const inputs = screen.getAllByPlaceholderText(/Type answer/i);
    const checkButtons = screen.getAllByRole('button', { name: /^Check$/i });

    expect(inputs.length).toBe(4);
    packet.problems.forEach((p, idx) => {
      fireEvent.change(inputs[idx], { target: { value: p.answerDisplay } });
      fireEvent.click(checkButtons[idx]);
    });

    expect(screen.getByTestId('champion-certificate')).toBeTruthy();
    expect(screen.getByText(/Mission Mastered!/i)).toBeTruthy();
  });

  it('renders 60-minute Small-Group Rotation Plan and OMNIS Control Verification Gate', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Small-Group Plan/i }));
    expect(screen.getByText(/60-Minute enVision Math Block/i)).toBeTruthy();
    expect(screen.getByText(/Rotation 1/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /OMNIS Control/i }));
    expect(screen.getByText(/Zero-Hallucination Classroom Proof/i)).toBeTruthy();
    expect(screen.getByText(/omnis_generate_envision_packet/i)).toBeTruthy();
  });

  it('walks smoothly through all 6 interactive Guided Tour steps and returns to Lesson Studio', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Take a Tour$/i }));
    expect(screen.getByTestId('guided-tour-card')).toBeTruthy();
    expect(screen.getByText(/Step 1 of 6/i)).toBeTruthy();

    // Step 2: Trailblazers zero-stigma track
    fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    expect(screen.getByText(/Step 2 of 6/i)).toBeTruthy();
    expect(screen.getByText(/Trailblazers Mission/i)).toBeTruthy();

    // Step 3: Bilingual Word Wall preview opens
    fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    expect(screen.getByText(/Step 3 of 6/i)).toBeTruthy();

    // Step 4: Teacher Key reveals verified answers
    fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    expect(screen.getByText(/Step 4 of 6/i)).toBeTruthy();
    expect(screen.getAllByText(/Verified Answer:/i).length).toBe(4);

    // Step 5: Small-Group Plan view
    fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    expect(screen.getByText(/Step 5 of 6/i)).toBeTruthy();
    expect(screen.getByText(/60-Minute enVision Math Block/i)).toBeTruthy();

    // Step 6: Student Champion Mode view
    fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    expect(screen.getByText(/Step 6 of 6/i)).toBeTruthy();
    expect(screen.getAllByText(/Student Champion Mode/i).length).toBeGreaterThan(0);

    // Finish returns cleanly to Lesson Studio
    fireEvent.click(screen.getByRole('button', { name: /Finish Tour/i }));
    expect(screen.queryByTestId('guided-tour-card')).toBeNull();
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

  it('switches across all 3 DFW Middle School POCs (Dallas ISD, Richardson ISD, Allen ISD) and Principal Overview', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /DFW Middle Schools/i }));
    expect(screen.getByText(/Three real DFW schools/i)).toBeTruthy();
    expect(screen.getAllByText(/W\.H\. Gaston Middle School/i).length).toBeGreaterThan(0);

    // Switch to Apollo Junior High (Richardson ISD)
    fireEvent.click(screen.getByRole('button', { name: /Apollo Junior High School/i }));
    expect(screen.getByText(/Savvas Texas TEKS/i)).toBeTruthy();

    // Switch to Curtis Middle School (Allen ISD) & inspect Principal Overview
    fireEvent.click(screen.getByRole('button', { name: /Walter & Lois Curtis Middle School/i }));
    fireEvent.click(screen.getByRole('tab', { name: /Principal Overview/i }));
    expect(screen.getAllByText(/TEA A-Rated · Mathematics Distinction/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/84%/i).length).toBeGreaterThan(0);
  });
});
