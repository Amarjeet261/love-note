import React from 'react';
import { ArrowRight, Cake, Check, Heart } from 'lucide-react';
import { Strokes } from './EnvelopeArt';
import './Adore.css';

export default function Adore({ content, selectedIdx, onSelect, onNext }) {
  return (
    <div className="reasons-content">
      <header className="reasons-header">
        <h1>
          <Strokes className="reasons-rays" />
          {content.title}
          <Strokes className="reasons-rays -scale-x-100" />
        </h1>
        <div className="reasons-ribbon">
          <p>
            <Heart size={15} aria-hidden="true" />
            <span>{content.subtitle}</span>
            <Heart size={15} aria-hidden="true" />
          </p>
        </div>
      </header>

      <div className="reasons-grid">
        {content.list.map((reason, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              className="reason-card"
              aria-pressed={isSelected}
              onClick={() => onSelect(isSelected ? null : idx)}
            >
              {isSelected && (
                <span className="reason-check" aria-hidden="true"><Check size={17} strokeWidth={3} /></span>
              )}
              <span className="reason-art" aria-hidden="true" />
              <span className="reason-text">{reason.text}</span>
            </button>
          );
        })}
      </div>

      <div className="reasons-action">
        <Strokes className="reasons-rays rotate-45" />
        <button type="button" onClick={onNext}>
          <Cake size={29} aria-hidden="true" />
          {content.button}
          <ArrowRight size={21} aria-hidden="true" />
        </button>
        <Strokes className="reasons-rays -rotate-45 -scale-x-100" />
      </div>
    </div>
  );
}
