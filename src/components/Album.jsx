import React from 'react';
import { Heart, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function Album({ slidesConfig, slideIndex, setSlideIndex, onNext, onBack }) {
  const currentSlide = slidesConfig[slideIndex];

  const handlePrev = () => {
    setSlideIndex(prev => (prev === 0 ? slidesConfig.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex(prev => (prev === slidesConfig.length - 1 ? 0 : prev + 1));
  };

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
        <Heart size={12} fill="currentColor" /> OUR MOMENTS
      </div>
      
      <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-text-title mt-0 mb-1 text-center">
        us, in a few frames
      </h1>
      <div className="font-handwritten text-2xl md:text-3xl text-primary-dark italic -mt-1 mb-5">
        a handful of moments I'd relive on loop ♡
      </div>

      {/* Carousel Container */}
      <div className="relative w-full max-w-[220px] min-[360px]:max-w-[260px] md:max-w-[320px] my-4 md:my-5 flex flex-col items-center">
        <button 
          className="absolute top-[40%] -translate-y-1/2 w-8 h-8 md:w-9 md:h-9 bg-white/85 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-black/5 cursor-pointer z-10 hover:bg-primary-light hover:scale-105 active:scale-100 transition-all text-primary-dark left-1 min-[360px]:-left-10 md:-left-12" 
          onClick={handlePrev} 
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="w-full relative">
          <div className="bg-white p-2 pb-4 md:p-3 md:pb-6 shadow-md border border-black/5 rounded-lg flex flex-col items-center transition-all duration-300 w-full">
            <div className="w-full aspect-square rounded overflow-hidden">
              {React.createElement(currentSlide.component)}
            </div>
            <div className="text-[10px] md:text-[11px] text-primary-dark font-bold tracking-widest mt-2.5">
              {currentSlide.index}
            </div>
            <div className="font-handwritten text-base md:text-xl min-h-[44px] md:min-h-[52px] flex items-center justify-center text-text-main text-center px-1">
              {currentSlide.caption}
            </div>
          </div>
        </div>

        <button 
          className="absolute top-[40%] -translate-y-1/2 w-8 h-8 md:w-9 md:h-9 bg-white/85 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-black/5 cursor-pointer z-10 hover:bg-primary-light hover:scale-105 active:scale-100 transition-all text-primary-dark right-1 min-[360px]:-right-10 md:-right-12" 
          onClick={handleNext} 
          aria-label="Next slide"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 mt-4 md:mt-5">
        {slidesConfig.map((slide, idx) => (
          <div 
            key={idx}
            className={`w-[40px] h-[40px] md:w-11 md:h-11 rounded-lg border-2 cursor-pointer overflow-hidden shadow-sm transition-all duration-200 ${slideIndex === idx ? 'border-primary-brand scale-105 shadow-md shadow-primary-brand/15' : 'border-transparent'}`}
            onClick={() => setSlideIndex(idx)}
          >
            {React.createElement(slide.component)}
          </div>
        ))}
      </div>

      <button 
        className="bg-gradient-to-br from-violet-400 to-primary-dark text-white font-bold py-3 px-6 md:py-3.5 md:px-8 rounded-full shadow-lg shadow-primary-dark/20 hover:shadow-xl hover:shadow-primary-dark/30 hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.02] transition-all text-xs md:text-sm tracking-wider uppercase inline-flex items-center gap-2 mt-7 md:mt-8" 
        onClick={onNext}
      >
        WHY I ADORE YOU <ArrowRight size={16} />
      </button>
    </div>
  );
}
