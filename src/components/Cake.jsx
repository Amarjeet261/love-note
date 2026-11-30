import React, { useState } from 'react';
import { ArrowRight, Heart, Wind } from 'lucide-react';
import Confetti from './Confetti';
import { Sparkle, Strokes } from './EnvelopeArt';
import './Cake.css';

export default function Cake({ content, onNext }) {
  const total = Math.min(Math.max(Math.round(content.candles) || 1, 1), 10);
  const candles = Array.from({ length: total }, (_, idx) => idx);

  const [blownOut, setBlownOut] = useState(() => new Set());
  const allOut = blownOut.size === total;

  const blow = (idx) => setBlownOut((prev) => new Set(prev).add(idx));

  return (
    <div className="fade-in flex flex-col items-center w-full">
      <header aria-live="polite" className="reasons-header cake-header">
        <h1>
          <Strokes className="reasons-rays" />
          {allOut ? content.doneTitle : content.title}
          <Strokes className="reasons-rays -scale-x-100" />
        </h1>
        <div className="reasons-ribbon">
          <p>
            <Heart size={17} fill="currentColor" aria-hidden="true" />
            <span>{allOut ? content.doneSubtitle : content.subtitle}</span>
            <Heart size={17} fill="currentColor" aria-hidden="true" />
          </p>
        </div>
      </header>

      <div className={`cake-stage ${allOut ? 'lights-on' : ''}`}>
        <Sparkle className="cake-sparkle cake-sparkle-left" color="#fff" />
        <Sparkle className="cake-sparkle cake-sparkle-right" color="#fff" />
        <span className="cake-gift cake-gift-left" aria-hidden="true">🎁</span>
        <span className="cake-gift cake-gift-right" aria-hidden="true">🎁</span>
        <div className="cake">
          <div className="cake-candles">
            {candles.map((idx) => {
              const isOut = blownOut.has(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  className={`candle ${isOut ? 'is-out' : ''}`}
                  onClick={() => blow(idx)}
                  aria-disabled={isOut}
                  aria-label={isOut ? `Candle ${idx + 1} is out` : `Blow out candle ${idx + 1}`}
                >
                  <span className="candle-flame" />
                  <span className="candle-smoke" />
                  <span className="candle-stick" />
                </button>
              );
            })}
          </div>
          <div className="cake-top" aria-hidden="true"><span>• · • · • · •</span></div>
          <div className="cake-base" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span></div>
          <div className="cake-plate" />
          <div className="cake-stand" aria-hidden="true"><span>🎀</span></div>
        </div>
      </div>

      {allOut && <Confetti />}
      <div className="reasons-action cake-action">
        <Strokes className="reasons-rays rotate-45" />
        <button type="button" onClick={allOut ? onNext : () => setBlownOut(new Set(candles))}>
          {!allOut && <Wind size={28} aria-hidden="true" />}
          {allOut ? content.button : 'Blow them all out'}
          <ArrowRight size={20} aria-hidden="true" />
        </button>
        <Strokes className="reasons-rays -rotate-45 -scale-x-100" />
      </div>
    </div>
  );
}
