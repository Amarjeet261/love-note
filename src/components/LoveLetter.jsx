import React from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { Strokes } from './EnvelopeArt';
import './LoveLetter.css';

export default function LoveLetter({ content, chosenReason, onReset }) {
  const Flower = chosenReason?.icon;

  return (
    <div className="letter-content">
      <div className="letter-envelope">
        <img className="letter-pocket letter-pocket-back" src="/screen-six-box.webp" alt="" />
        <article className="letter-paper">
          <div className="letter-medallion" aria-hidden="true">
            <span><img src="/last-img.webp" alt="" width={1254} height={1254} /></span>
            <Heart size={14} fill="currentColor" />
          </div>
          <h1 className="letter-greeting">
            <Strokes className="w-5 shrink-0" />
            {content.greeting}
            <Strokes className="w-5 shrink-0 -scale-x-100" />
          </h1>
          <div className="letter-rule" aria-hidden="true"><Heart size={13} fill="currentColor" /></div>

          <div className="letter-body">
            {content.body.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
          </div>

          <p className="letter-sign-off"><em>{content.signOff}</em></p>
          <div className="letter-signature">
            <Heart size={14} aria-hidden="true" />
            <p>{content.signature}</p>
            <Heart size={14} aria-hidden="true" />
          </div>
          <p className="letter-postscript"><em>{content.postscript}</em></p>

          {chosenReason && (
            <div className="letter-reason" aria-label="The reason you picked">
              <span aria-hidden="true"><Flower /></span>
              {chosenReason.text}
            </div>
          )}

          <div className="letter-stickers" aria-hidden="true">
            {['gift', 'cake', 'envelope'].map((sticker) => (
              <div key={sticker}><span className={`letter-sticker letter-sticker-${sticker}`} /></div>
            ))}
          </div>
        </article>
        <img className="letter-pocket letter-pocket-front" src="/screen-six-box.webp" alt={content.footer} />
      </div>

      <div className="reasons-action letter-action">
        <Strokes className="reasons-rays rotate-45" />
        <button type="button" onClick={onReset}><RotateCcw size={17} /> Open it again</button>
        <Strokes className="reasons-rays -rotate-45 -scale-x-100" />
      </div>
    </div>
  );
}
