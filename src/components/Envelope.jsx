import React from 'react';
import { Heart, Pointer } from 'lucide-react';
import {
  BalloonBunch,
  EnvelopeScenery,
  Sparkle,
  Strokes,
  Underline,
  WaxSeal,
} from './EnvelopeArt';

export default function Envelope({ content, seal, isOpen, onOpen }) {
  return (
    <>
      <EnvelopeScenery />

      <div className="fade-in relative flex flex-col items-center w-full pt-8 sm:pt-1">
        <header className="text-center">
          <h1 className="relative inline-block px-6 sm:px-8 font-serif text-3xl md:text-4xl font-extrabold text-text-title text-balance">
            <Strokes className="absolute left-0 bottom-0 w-4 sm:w-6" />
            {content.title}
            <Strokes className="absolute right-0 top-0 w-4 sm:w-6 -scale-x-100" />
          </h1>
          <p className="font-handwritten text-2xl md:text-3xl text-primary-dark leading-tight text-balance">
            {content.subtitle}
            <Heart size={18} color="#ff6f9f" strokeWidth={2.5} className="inline ml-1.5 rotate-12" />
          </p>
          <Underline className="w-52 ml-auto mr-auto sm:translate-x-10" />
        </header>

        <div className="envelope-illustration relative w-full flex justify-center mt-1">
          <BalloonBunch side="left" className="absolute -left-3 min-[600px]:-left-2 -top-5 min-[600px]:-top-14 w-[88px] min-[600px]:w-[132px]" />
          <BalloonBunch side="right" className="absolute -right-3 min-[600px]:-right-2 -top-5 min-[600px]:-top-14 w-[88px] min-[600px]:w-[132px]" />

          <div className="relative w-[clamp(152px,45vw,208px)]">
            <img
              src="/happy-birthday-girl.webp"
              alt="Birthday girl smiling in front of her cake"
              width={1399}
              height={1124}
              fetchPriority="high"
              className="block w-full h-auto"
            />
            <Sparkle className="absolute -left-4 top-8 w-3" />
            <Sparkle className="absolute -left-6 bottom-5 w-2.5" color="#b794f6" />
            <Sparkle className="absolute -right-4 top-12 w-3.5" />
          </div>
        </div>

        <button
          type="button"
          className={`envelope-wrapper mt-1 ${isOpen ? 'open' : ''}`}
          onClick={onOpen}
          aria-label="Open your birthday envelope"
        >
          <span className="envelope"></span>

          <span className="envelope-letter">
            <Heart size={18} fill="#FF7597" color="#FF7597" />
            <span className="font-handwritten text-xl text-primary-dark font-bold">
              happy birthday!
            </span>
          </span>

          <span className="envelope-front">
            <svg viewBox="0 0 300 190" preserveAspectRatio="none" width="100%" height="100%">
              <path d="M0 0L150 100L0 190Z" fill="#fbf9ff" />
              <path d="M300 0L150 100L300 190Z" fill="#f6f1fe" />
              <path d="M0 190L136 98Q150 89 164 98L300 190Z" fill="#fff" stroke="#e2d7f7" strokeWidth="1.5" />
            </svg>
          </span>

          <span className="envelope-flap">
            <svg viewBox="0 0 300 116" preserveAspectRatio="none" width="100%" height="100%">
              <defs>
                <linearGradient id="flap-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff" />
                  <stop offset="100%" stopColor="#f3ecfd" />
                </linearGradient>
              </defs>
              <path
                d="M0 14Q0 0 14 0H286Q300 0 300 14L166 104Q150 115 134 104Z"
                fill="url(#flap-fill)"
                stroke="#e2d7f7"
                strokeWidth="1.5"
              />
            </svg>
          </span>

          <span className="envelope-label font-handwritten text-2xl text-primary-dark font-bold">
            <Strokes className="w-4" color="#ff6f9f" />
            <Heart size={14} color="#ff6f9f" strokeWidth={2.5} className="-rotate-12" />
            open me!
            <Heart size={12} color="#ff6f9f" strokeWidth={2.5} className="rotate-12 -translate-y-2" />
            <Strokes className="w-4 -scale-x-100" color="#ff6f9f" />
          </span>

          <span className="wax-seal">
            <WaxSeal letter={seal} />
          </span>
        </button>

        <button
          type="button"
          onClick={onOpen}
          className="mt-7 inline-flex items-center gap-2 bg-white/85 border border-primary-light rounded-full pl-5 pr-4 py-2 text-xs sm:text-sm font-medium text-text-title shadow-[0_6px_18px_rgba(123,89,227,0.2)] hover:-translate-y-0.5 transition-transform"
        >
          {content.hint}
          <Pointer size={20} className="text-primary-dark flex-shrink-0" />
        </button>
      </div>
    </>
  );
}
