import React from 'react';
import type { VisualSpec } from '../engine/mathEngine';

export const TrackIcon: React.FC<{ shape: 'compass' | 'star' | 'rocket'; size?: number }> = ({
  shape,
  size = 15,
}) => {
  if (shape === 'compass') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (shape === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <polygon points="12,3 14.8,8.8 21,9.7 16.5,14.1 17.6,20.3 12,17.3 6.4,20.3 7.5,14.1 3,9.7 9.2,8.8" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 3c4 3 6 7 6 12l-3-1.5L12 17l-3-3.5L6 15c0-5 2-9 6-12z" />
      <circle cx="12" cy="10" r="1.5" fill="currentColor" />
    </svg>
  );
};

export const MathVisual: React.FC<{ visual: VisualSpec }> = ({ visual }) => {
  if (visual.kind === 'none') return null;

  if (visual.kind === 'fraction_bars') {
    const barW = 250;
    const renderBar = (label: string, num: number, den: number, y: number, color: string) => {
      const segW = barW / den;
      return (
        <g key={`${label}-${y}`}>
          <text x="0" y={y + 15} className="svg-label">{label}</text>
          {Array.from({ length: den }).map((_, i) => (
            <rect
              key={i}
              x={108 + i * segW}
              y={y}
              width={segW - 3}
              height={22}
              rx="4"
              className={i < num ? 'bar-filled' : 'bar-empty'}
              fill={i < num ? color : undefined}
              strokeWidth="1.1"
            />
          ))}
        </g>
      );
    };
    return (
      <div className="visual-box">
        <svg viewBox="0 0 375 64" className="math-svg" role="img" aria-label="Fraction bar visual model">
          {renderBar(visual.labelA, visual.numA, visual.denA, 4, 'rgba(35, 72, 62, 0.72)')}
          {renderBar(visual.labelB, visual.numB, visual.denB, 36, 'rgba(189, 134, 45, 0.72)')}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'place_value') {
    return (
      <div className="visual-box">
        <div className="pv-table" role="img" aria-label="Place value chart">
          {visual.digits.map((d, i) => (
            <div key={i} className={`pv-cell ${d.highlight ? 'pv-hi' : ''}`}>
              <span className="pv-place">{d.place}</span>
              <strong className="pv-val">{d.value}</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.kind === 'area_model') {
    return (
      <div className="visual-box">
        <svg viewBox="0 0 340 96" className="math-svg" role="img" aria-label="Area model diagram">
          <text x="120" y="16" className="svg-label" textAnchor="middle">{visual.topA}</text>
          <text x="255" y="16" className="svg-label" textAnchor="middle">{visual.topB}</text>
          <text x="34" y="58" className="svg-label" textAnchor="middle">{visual.sideA}</text>
          <rect x="55" y="24" width="130" height="58" rx="5" fill="rgba(35,72,62,0.14)" stroke="#23483e" strokeWidth="1.2" />
          <rect x="190" y="24" width="130" height="58" rx="5" fill="rgba(189,134,45,0.15)" stroke="#bd862d" strokeWidth="1.2" />
          <text x="120" y="57" className="svg-sub" textAnchor="middle">{visual.sideA} × {visual.topA}</text>
          <text x="255" y="57" className="svg-sub" textAnchor="middle">{visual.sideA} × {visual.topB}</text>
        </svg>
      </div>
    );
  }

  if (visual.kind === 'prism_volume') {
    return (
      <div className="visual-box">
        <svg viewBox="0 0 320 112" className="math-svg" role="img" aria-label={`Rectangular prism ${visual.l} by ${visual.w} by ${visual.h}`}>
          <polygon points="70,34 190,34 235,16 115,16" fill="rgba(38,74,112,0.18)" stroke="#264a70" strokeWidth="1.2" />
          <polygon points="70,34 190,34 190,90 70,90" fill="rgba(35,72,62,0.12)" stroke="#23483e" strokeWidth="1.2" />
          <polygon points="190,34 235,16 235,72 190,90" fill="rgba(189,134,45,0.18)" stroke="#bd862d" strokeWidth="1.2" />
          <text x="130" y="106" className="svg-label" textAnchor="middle">l = {visual.l} {visual.unit}</text>
          <text x="250" y="88" className="svg-label">w = {visual.w} {visual.unit}</text>
          <text x="20" y="66" className="svg-label">h = {visual.h}</text>
        </svg>
      </div>
    );
  }

  if (visual.kind === 'coordinate_grid') {
    const size = 140;
    const pad = 26;
    const step = size / visual.maxAxis;
    return (
      <div className="visual-box">
        <svg viewBox="0 0 215 185" className="math-svg" role="img" aria-label="Coordinate plane grid">
          {Array.from({ length: visual.maxAxis + 1 }).map((_, i) => (
            <g key={i}>
              <line x1={pad} y1={pad + i * step} x2={pad + size} y2={pad + i * step} stroke="rgba(29,40,38,0.14)" strokeWidth="1" />
              <line x1={pad + i * step} y1={pad} x2={pad + i * step} y2={pad + size} stroke="rgba(29,40,38,0.14)" strokeWidth="1" />
            </g>
          ))}
          <line x1={pad} y1={pad + size} x2={pad + size + 8} y2={pad + size} stroke="#1d2826" strokeWidth="1.4" />
          <line x1={pad} y1={pad + size} x2={pad} y2={pad - 8} stroke="#1d2826" strokeWidth="1.4" />
          <text x={pad + size + 12} y={pad + size + 4} className="svg-label">x</text>
          <text x={pad - 4} y={pad - 12} className="svg-label">y</text>
          {visual.points.map((pt) => {
            const cx = pad + pt.x * step;
            const cy = pad + size - pt.y * step;
            return (
              <g key={pt.label}>
                <circle cx={cx} cy={cy} r="4.5" fill="#a64f33" />
                <text x={cx + 7} y={cy - 5} className="svg-point">{pt.label} ({pt.x},{pt.y})</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'line_plot') {
    return (
      <div className="visual-box">
        <svg viewBox="0 0 320 98" className="math-svg" role="img" aria-label="Fractional line plot">
          <line x1="30" y1="72" x2="290" y2="72" stroke="#1d2826" strokeWidth="1.4" />
          {visual.values.map((v, idx) => {
            const x = 80 + idx * 80;
            return (
              <g key={v.label}>
                <line x1={x} y1="67" x2={x} y2="77" stroke="#1d2826" strokeWidth="1.4" />
                <text x={x} y="92" className="svg-label" textAnchor="middle">{v.label} {visual.unit}</text>
                {Array.from({ length: v.count }).map((_, c) => (
                  <text key={c} x={x} y={60 - c * 14} className="svg-x" textAnchor="middle">×</text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'polygon_card') {
    return (
      <div className="visual-box">
        <svg viewBox="0 0 320 84" className="math-svg" role="img" aria-label={visual.shapeName}>
          <rect x="26" y="14" width="56" height="56" fill="rgba(35,72,62,0.14)" stroke="#23483e" strokeWidth="1.8" />
          <rect x="26" y="60" width="10" height="10" fill="none" stroke="#a64f33" strokeWidth="1.2" />
          <text x="104" y="34" className="svg-point">{visual.shapeName}</text>
          <text x="104" y="52" className="svg-sub">{visual.sides} equal sides · {visual.rightAngles} right angles</text>
          <text x="104" y="68" className="svg-sub">{visual.parallelPairs} pairs of parallel sides</text>
        </svg>
      </div>
    );
  }

  return null;
};
