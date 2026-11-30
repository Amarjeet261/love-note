import React, { useState } from 'react';
import { createPortal } from 'react-dom';

const COLORS = ['#ff7597', '#9b7bf6', '#ffd45c', '#7fd1a8', '#6ec6ff'];

const makePieces = (count) =>
  Array.from({ length: count }, (_, idx) => {
    const width = 6 + Math.random() * 6;
    return {
      left: `${Math.random() * 100}%`,
      width,
      height: width * 1.6,
      background: COLORS[idx % COLORS.length],
      animationDelay: `${Math.random() * 0.8}s`,
      animationDuration: `${2.4 + Math.random() * 1.8}s`,
      '--drift': `${(Math.random() - 0.5) * 180}px`,
      '--spin': `${360 + Math.random() * 720}deg`,
    };
  });

// One burst of falling confetti over the whole screen.
export default function Confetti({ count = 90 }) {
  const [pieces] = useState(() => makePieces(count));

  return createPortal(
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, idx) => (
        <span key={idx} style={style} />
      ))}
    </div>,
    document.body,
  );
}
