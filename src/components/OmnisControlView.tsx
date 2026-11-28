import React, { useState } from 'react';
import {
  buildOmnisPromptTemplate,
  OMNIS_CLASSROOM_TOOLS,
} from '../engine/classroomTools';
import type { EslMode, ThemeId, TrackId } from '../engine/envisionCatalog';
import type { GeneratedPacket } from '../engine/mathEngine';

interface OmnisControlViewProps {
  topicId: number;
  track: TrackId;
  eslMode: EslMode;
  theme: ThemeId;
  packet: GeneratedPacket;
}

export const OmnisControlView: React.FC<OmnisControlViewProps> = ({
  topicId,
  track,
  eslMode,
  theme,
  packet,
}) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedTools, setCopiedTools] = useState(false);

  const promptText = buildOmnisPromptTemplate(topicId, track, eslMode, theme);
  const toolsJson = JSON.stringify(OMNIS_CLASSROOM_TOOLS, null, 2);

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for non-HTTPS or sandboxed previews
    }
    setter(true);
    setTimeout(() => setter(false), 1800);
  };

  return (
    <div className="control-shell">
      <section className="control-panel">
        <div className="station-header">
          <div>
            <span className="micro-label">OMNIS Independent Math Verification Gate</span>
            <h2 className="sheet-title">Zero-Hallucination Classroom Proof</h2>
            <p className="sheet-big-idea">
              Raw chat bots often miscompute fractions, regrouping, or multi-step word problems. OMNIS verifies every single student problem and teacher answer key deterministically before it ever hits a copier.
            </p>
          </div>
          <div className="verified-pill">
            <span className="status-dot" />
            <span>{packet.receipt.receiptId}</span>
          </div>
        </div>

        <div className="receipt-grid">
          <div className="receipt-card">
            <span className="micro-label">Active Packet Verification</span>
            <ul className="check-list">
              {packet.receipt.checksRun.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
            <div className="fingerprint-row">
              <span>Deterministic Proof Fingerprint</span>
              <code>{packet.receipt.fingerprint}</code>
            </div>
          </div>

          <div className="receipt-card">
            <span className="micro-label">Exact Solver Equations Checked</span>
            <div className="proof-list">
              {packet.problems.map((p, idx) => (
                <div key={p.id} className="proof-line">
                  <span>
                    #{idx + 1} {p.slot}
                  </span>
                  <code>{p.proofExpression}</code>
                  <strong className="val-emerald">{p.answerDisplay}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bridge-grid">
        <div className="control-panel">
          <div className="station-header">
            <div>
              <span className="micro-label">Run Through OMNIS · Ready-to-Paste Prompt</span>
              <h3 className="sub-title">Customize Any enVision Lesson</h3>
            </div>
            <button
              type="button"
              className="primary-btn compact"
              onClick={() => copyText(promptText, setCopiedPrompt)}
            >
              {copiedPrompt ? 'Copied' : 'Copy Prompt'}
            </button>
          </div>
          <pre className="code-block">{promptText}</pre>
        </div>

        <div className="control-panel">
          <div className="station-header">
            <div>
              <span className="micro-label">OMNIS Classroom Tool Schemas ({OMNIS_CLASSROOM_TOOLS.length})</span>
              <h3 className="sub-title">Connect Directly to OMNIS / Claude</h3>
            </div>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => copyText(toolsJson, setCopiedTools)}
            >
              {copiedTools ? 'Copied JSON' : 'Copy Schemas'}
            </button>
          </div>
          <pre className="code-block compact-code">{toolsJson}</pre>
        </div>
      </section>
    </div>
  );
};
