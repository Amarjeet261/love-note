import React from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';

// `raised` gives white, wider-set buttons for pages with a picture background
export function TopBar({ onBack, step, totalSteps, isPlaying, onToggleMusic, raised = false }) {
  const surface = raised
    ? 'bg-white/90 hover:bg-white border border-white shadow-[0_4px_12px_rgba(123,89,227,0.28)]'
    : 'bg-primary-light hover:bg-primary-brand/20';

  return (
    <nav className={`grid grid-cols-3 items-center ${raised ? 'w-full sm:w-[calc(100%+24px)] mb-3' : 'w-full mb-5'}`}>
      <button
        type="button"
        onClick={onBack}
        className={`justify-self-start inline-flex items-center gap-1.5 text-xs font-semibold text-primary-dark px-4 py-2 rounded-full transition-colors ${surface}`}
      >
        <ArrowLeft size={14} /> Back
      </button>

      <div
        className="justify-self-center flex gap-1.5"
        role="img"
        aria-label={`Page ${step + 1} of ${totalSteps}`}
      >
        {Array.from({ length: totalSteps }, (_, idx) => (
          <span
            key={idx}
            aria-current={idx === step ? 'step' : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${idx === step ? 'w-5 bg-primary-dark' : 'w-2 bg-primary-brand/30'}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        className={`justify-self-end w-9 h-9 rounded-full flex items-center justify-center text-primary-dark transition-colors ${surface}`}
      >
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>
    </nav>
  );
}

export function Heading({ title, subtitle }) {
  return (
    <header className="text-center mb-5 px-1">
      <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-text-title mb-1 text-balance">
        {title}
      </h1>
      <p className="font-handwritten text-2xl md:text-3xl text-primary-dark leading-tight text-balance">
        {subtitle}
      </p>
    </header>
  );
}

export function PrimaryButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-6 bg-primary-dark text-white font-bold text-sm md:text-base py-3 px-8 rounded-full shadow-[0_5px_0_#5a3cba] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#5a3cba] active:translate-y-1 active:shadow-[0_1px_0_#5a3cba] transition-all"
    >
      {children}
    </button>
  );
}
