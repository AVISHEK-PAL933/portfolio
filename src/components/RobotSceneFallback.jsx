import React from 'react';

export function RobotFallback({ compact = false }) {
  return (
    <div
      className="robot-fallback-card"
      style={compact ? { width: 210, height: 245 } : undefined}
      role="img"
      aria-label="Minimalist AI Companion Emblem"
    >
      <svg
        width="96"
        height="112"
        viewBox="0 0 96 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="24" y="14" width="48" height="32" rx="16" fill="#FAF7F2" stroke="#161513" strokeWidth="2" />
        <rect x="32" y="22" width="32" height="16" rx="8" fill="#161513" />
        <circle cx="42" cy="30" r="3" fill="#38BDF8" />
        <circle cx="54" cy="30" r="3" fill="#38BDF8" />
        <path d="M48 8V14" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="48" cy="7" r="3" fill="#38BDF8" />
        <rect x="29" y="51" width="38" height="24" rx="11" fill="#EAE3D5" stroke="#161513" strokeWidth="2" />
        <circle cx="48" cy="63" r="4" fill="#2563EB" />
        <rect x="16" y="54" width="8" height="20" rx="4" fill="#FAF7F2" stroke="#161513" strokeWidth="1.75" />
        <rect x="72" y="54" width="8" height="20" rx="4" fill="#FAF7F2" stroke="#161513" strokeWidth="1.75" />
        <rect x="34" y="79" width="10" height="22" rx="5" fill="#FAF7F2" stroke="#161513" strokeWidth="1.75" />
        <rect x="52" y="79" width="10" height="22" rx="5" fill="#FAF7F2" stroke="#161513" strokeWidth="1.75" />
      </svg>
      <span
        style={{
          fontSize: '0.68rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--ink-muted)',
          fontWeight: 600,
        }}
      >
        AP · Companion Unit
      </span>
    </div>
  );
}
