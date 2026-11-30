// Art for the envelope page
import React from 'react';

export function Sparkle({ className = '', color = '#ffc23d' }) {
  return (
    <svg viewBox="0 0 24 24" className={`twinkle ${className}`} aria-hidden="true">
      <path
        d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"
        fill={color}
      />
    </svg>
  );
}

// Three short pen strokes, used beside the title and "open me!"
export function Strokes({ className = '', color = '#ffb02e' }) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden="true">
      <path
        d="M20 7L13 2M18 15H6M20 22L13 26"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Underline({ className = '' }) {
  return (
    <svg viewBox="0 0 200 16" className={className} aria-hidden="true">
      <path
        d="M4 11Q80 0 164 5M118 13Q155 8 196 9"
        fill="none"
        stroke="#ff6f9f"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// One picture (public/balloon.webp) is used for both sides; the left one is mirrored
export function BalloonBunch({ side, className = '' }) {
  return (
    <img
      src="/balloon.webp"
      alt=""
      className={`float-item pointer-events-none select-none ${side === 'left' ? '[scale:-1_1]' : '[animation-delay:1.5s]'} ${className}`}
    />
  );
}

// public/flage.webp hangs from the top-left corner and is mirrored on the right
function Bunting({ className = '' }) {
  return <img src="/flage.webp" alt="" className={`select-none ${className}`} />;
}

export function PartyPuppy() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="puppy-glow" cx="50%" cy="45%" r="55%">
          <stop offset="55%" stopColor="#fff" />
          <stop offset="100%" stopColor="#ffdbe9" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="52" r="45" fill="url(#puppy-glow)" stroke="#ffc9de" strokeWidth="2.5" />
      {/* Ears */}
      <path d="M33 40C18 36 14 62 24 69C32 73 35 60 35 50Z" fill="#c9855a" />
      <path d="M67 40C82 36 86 62 76 69C68 73 65 60 65 50Z" fill="#c9855a" />
      {/* Face */}
      <circle cx="50" cy="57" r="25" fill="#f8cfa4" />
      <ellipse cx="50" cy="68" rx="13" ry="10" fill="#fff4e8" />
      <ellipse cx="40.5" cy="53" rx="6.5" ry="8" fill="#fff4e8" />
      <ellipse cx="59.5" cy="53" rx="6.5" ry="8" fill="#fff4e8" />
      <circle cx="41" cy="54" r="3.4" fill="#3a2418" />
      <circle cx="59" cy="54" r="3.4" fill="#3a2418" />
      <circle cx="42.2" cy="52.8" r="1.1" fill="#fff" />
      <circle cx="60.2" cy="52.8" r="1.1" fill="#fff" />
      <path d="M46.5 72Q50 80 53.5 72Z" fill="#ff7597" />
      <ellipse cx="50" cy="63.5" rx="3.8" ry="2.8" fill="#2b1a12" />
      <path d="M44 70Q47 74 50 69Q53 74 56 70M50 66V69" fill="none" stroke="#2b1a12" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="33.5" cy="64" r="3.5" fill="#ff9db0" opacity="0.7" />
      <circle cx="66.5" cy="64" r="3.5" fill="#ff9db0" opacity="0.7" />
      {/* Party hat */}
      <g transform="rotate(12 50 34)">
        <path d="M50 5L35 36Q50 42 65 36Z" fill="#8f66e8" />
        <path d="M44.5 17Q50 21 55.5 17M39 28.5Q50 35 61 28.5" fill="none" stroke="#ffd45c" strokeWidth="3" />
        <circle cx="50" cy="6" r="5" fill="#ff6f9f" />
      </g>
      {/* Hearts */}
      <path d="M18 27C15 20 7 24 10 30C12 34 18 37 18 37C18 37 24 34 26 30C29 24 21 20 18 27Z" fill="#ff5c8a" />
      <path d="M82 38C80 33 74 36 76 40C77 43 82 45 82 45C82 45 87 43 88 40C90 36 84 33 82 38Z" fill="#ff5c8a" />
    </svg>
  );
}

export function WaxSeal({ letter }) {
  return (
    <svg viewBox="0 0 70 86" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="seal-fill" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ff6e9c" />
          <stop offset="100%" stopColor="#d3124f" />
        </radialGradient>
      </defs>
      {/* Ribbon tails */}
      <path d="M21 46L8 76L19 73L25 85L38 54Z" fill="#e0245f" />
      <path d="M49 46L62 76L51 73L45 85L32 54Z" fill="#c91450" />
      {/* Scalloped wax edge */}
      <g fill="#e52a66">
        {Array.from({ length: 14 }, (_, idx) => {
          const angle = (idx / 14) * Math.PI * 2;
          return (
            <circle
              key={idx}
              cx={35 + Math.cos(angle) * 26}
              cy={33 + Math.sin(angle) * 26}
              r="6.5"
            />
          );
        })}
      </g>
      <circle cx="35" cy="33" r="28" fill="url(#seal-fill)" />
      <circle cx="35" cy="33" r="21" fill="none" stroke="#ff94b6" strokeWidth="2" opacity="0.75" />
      <text x="35" y="43" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="700" fontFamily="Outfit, sans-serif">
        {letter}
      </text>
    </svg>
  );
}

// Soft background shapes, bunting and sparkles that fill the whole card
export function EnvelopeScenery() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true" data-decor>
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f7f0ff] to-[#ffe8f5]" />
      <div className="absolute -left-[12%] top-[46%] w-[85%] h-[24%] rounded-[50%] bg-[#e4d5ff]/40 -rotate-[20deg]" />
      <div className="absolute right-0 bottom-0 w-[46%] h-[40%] bg-[#ffc9e6]/30 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />

      <Bunting className="absolute -left-2 top-0 w-[104px] min-[600px]:w-[166px]" />
      <Bunting className="absolute -right-2 top-0 w-[104px] min-[600px]:w-[166px] -scale-x-100" />

      <Sparkle className="absolute left-[19%] top-[66%] w-4" />
      <Sparkle className="absolute right-[18%] top-[57%] w-4" />
      <Sparkle className="absolute right-[5%] top-[44%] w-3" />
      <Sparkle className="absolute left-[7%] top-[52%] w-2.5" color="#ff8fbd" />
      <Sparkle className="absolute right-[12%] top-[72%] w-2.5" color="#b794f6" />
    </div>
  );
}
