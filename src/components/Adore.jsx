import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';

export default function Adore({ adoreConfig, clickedIdx, setClickedIdx, onNext, onBack }) {
  return (
    <div className="fade-in flex flex-col items-center w-full">
      {/* Back Button */}
      <div className="self-start mb-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-dark bg-primary-light hover:bg-primary-brand/20 px-4 py-2 rounded-full border border-primary-brand/20 shadow-sm transition-all hover:-translate-x-0.5 hover:shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 5-7 7 7 7"/></svg>
          Back
        </button>
      </div>
      <div className="px-4 py-1.5 mb-3 text-[11px] font-bold uppercase tracking-widest bg-primary-light text-primary-dark rounded-full border border-primary-brand/20 shadow-sm flex items-center gap-1.5">
        <Heart size={12} fill="currentColor" /> A LITTLE BOUQUET
      </div>

      <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-text-title mt-0 mb-1 text-center px-1">
        a bloom for every reason I adore you
      </h1>
      <div className="font-handwritten text-2xl md:text-3xl text-primary-dark italic -mt-1 mb-4">
        picked just for you ♡
      </div>

      {/* Interactive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3.5 w-full max-w-[540px] my-5 box-border">
        {adoreConfig.map((reason, idx) => {
          const IconComp = reason.icon;
          const isClicked = clickedIdx === idx;
          return (
            <div 
              key={idx} 
              className={`rounded-2xl p-2.5 md:p-5 shadow-sm border cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[80px] min-[360px]:min-h-[90px] md:min-h-[110px] box-border ${
                isClicked 
                  ? 'bg-primary-light border-primary-dark scale-[1.03] shadow-md shadow-primary-dark/10' 
                  : 'bg-white border-black/5 hover:-translate-y-1 hover:shadow-md hover:border-primary-light'
              }`}
              onClick={() => setClickedIdx(isClicked ? null : idx)}
            >
              <div 
                className="text-2xl md:text-3xl mb-1 md:mb-2 transition-transform duration-500" 
                style={{ animation: isClicked ? 'float-slow 2s infinite' : '' }}
              >
                <IconComp />
              </div>
              <div className="text-[10px] md:text-xs font-semibold text-text-main leading-snug text-center">
                {isClicked ? (
                  <span className="color-primary-dark font-bold">
                    ✨ {reason.text} ✨
                  </span>
                ) : (
                  reason.text
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-waves"></div>

      <button 
        className="bg-gradient-to-br from-violet-400 to-primary-dark text-white font-bold py-3 px-6 md:py-3.5 md:px-8 rounded-full shadow-lg shadow-primary-dark/20 hover:shadow-xl hover:shadow-primary-dark/30 hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.02] transition-all text-xs md:text-sm tracking-wider uppercase inline-flex items-center gap-2 mt-4" 
        onClick={onNext}
      >
        READ MY LETTER <ArrowRight size={16} />
      </button>
    </div>
  );
}
