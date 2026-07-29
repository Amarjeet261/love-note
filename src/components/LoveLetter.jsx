import React from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { SVGAssets } from './SVGAssets';

export default function LoveLetter({ letterConfig, adoreConfig, selectedFlowerIdx, onReset, onBack }) {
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
        <Heart size={12} fill="currentColor" /> A LETTER, JUST FOR YOU
      </div>

      <div className="bg-white rounded-2xl w-full max-w-[480px] p-4 min-[360px]:p-5 md:p-8 shadow-md border border-black/5 relative text-left box-border">
        <div className="flex flex-col items-center mb-4 md:mb-5">
          <div className="relative w-16 h-16 md:w-[72px] md:h-[72px] mb-3">
            <div className="absolute top-0 left-0 w-full h-full rounded-full bg-gradient-to-br from-primary-brand to-accent-pink p-0.5 box-border">
              <SVGAssets.PuppyHiding />
            </div>
          </div>
          <h2 className="font-handwritten text-3xl md:text-4xl text-primary-dark m-0">{letterConfig.title}</h2>
        </div>
        
        <hr className="border-none h-[1.5px] bg-gradient-to-r from-transparent via-primary-dark/30 to-transparent my-4" />
        
        <div className="text-[13px] md:text-[15px] leading-relaxed md:leading-loose text-text-main mb-5 md:mb-6">
          {letterConfig.body.map((paragraph, idx) => (
            <p key={idx} className="mb-3">{paragraph}</p>
          ))}
          <div className="font-handwritten text-2xl md:text-3xl text-accent-pink text-right mt-4">{letterConfig.signature}</div>
        </div>

        {/* Small Polaroid Strip */}
        <div className="flex gap-2 justify-center my-5">
          <div className="bg-white p-1 pb-2 shadow-sm border border-black/5 rounded-md flex flex-col items-center w-16 min-[360px]:w-[70px] md:w-[85px] rotate-[-4deg]">
            <SVGAssets.FlowerBasket />
          </div>
          <div className="bg-white p-1 pb-2 shadow-sm border border-black/5 rounded-md flex flex-col items-center w-16 min-[360px]:w-[70px] md:w-[85px] rotate-[2deg]">
            <SVGAssets.Tulips />
          </div>
          <div className="bg-white p-1 pb-2 shadow-sm border border-black/5 rounded-md flex flex-col items-center w-16 min-[360px]:w-[70px] md:w-[85px] rotate-[-2deg]">
            <SVGAssets.FrogILYSM />
          </div>
        </div>

        <hr className="border-none h-[1.5px] bg-gradient-to-r from-transparent via-primary-dark/30 to-transparent my-4" />

        {/* Selected flower from Adore page */}
        {adoreConfig && selectedFlowerIdx !== null && selectedFlowerIdx !== undefined && (() => {
          const chosen = adoreConfig[selectedFlowerIdx];
          const IconComp = chosen?.icon;
          return IconComp ? (
            <div className="flex flex-col items-center gap-2 my-3">
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary-brand/70">your chosen bloom ✨</div>
              <div className="flex items-center gap-3 bg-primary-light border border-primary-brand/20 rounded-2xl px-5 py-3 shadow-sm">
                <div className="w-10 h-10 flex-shrink-0">
                  <IconComp />
                </div>
                <span className="font-handwritten text-lg text-primary-dark italic">"{chosen.text}"</span>
              </div>
            </div>
          ) : null;
        })()}

        <hr className="border-none h-[1.5px] bg-gradient-to-r from-transparent via-primary-dark/30 to-transparent my-4" />
        
        <div className="text-center text-[10px] md:text-[11px] font-bold text-primary-brand tracking-widest uppercase">
          {letterConfig.badge}
        </div>
      </div>

      <button 
        className="bg-white text-primary-dark border-2 border-dashed border-primary-brand font-bold py-3 px-6 md:py-3.5 md:px-8 rounded-full shadow-lg shadow-primary-brand/10 hover:shadow-xl hover:shadow-primary-brand/15 hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.02] transition-all text-xs md:text-sm tracking-wider uppercase inline-flex items-center gap-2 mt-6 md:mt-7" 
        onClick={onReset}
      >
        <RotateCcw size={16} /> READ IT AGAIN
      </button>
    </div>
  );
}
