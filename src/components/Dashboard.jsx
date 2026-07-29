import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { SVGAssets } from './SVGAssets';
import MusicPlayer from './MusicPlayer';

export default function Dashboard({ 
  onNext,
  onBack,
  isPlaying, 
  setIsPlaying, 
  currentTime, 
  duration, 
  onProgressBarClick, 
  formatTime,
  songConfig
}) {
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
      {/* Hello Kitty Avatar */}
      <div className="w-[90px] h-[90px] rounded-full border-4 border-primary-brand/50 p-[3px] shadow-lg shadow-primary-brand/20 mb-4 bg-white">
        <SVGAssets.HelloKitty />
      </div>

      <div className="px-4 py-1.5 mb-3 text-[11px] font-bold uppercase tracking-widest bg-primary-light text-primary-dark rounded-full border border-primary-brand/20 shadow-sm flex items-center gap-1.5">
        <Heart size={12} fill="currentColor" /> FOR MY FAVOURITE PERSON
      </div>

      <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-text-title mt-0 mb-1 text-center">
        Happy Girlfriend's Day
      </h1>
      <div className="font-handwritten text-2xl md:text-3xl text-primary-dark italic -mt-1 mb-4">
        for you, always ♡
      </div>
      
      <p className="text-sm md:text-[15px] leading-relaxed text-text-sub max-w-[480px] text-center mx-auto mb-4 md:mb-5">
        Today is all about you. I built this tiny corner of the internet to say what I don't say often enough — that you make ordinary days feel like the good kind of story. Stay a while, my love.
      </p>

      {/* Music Widget */}
      <MusicPlayer 
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        currentTime={currentTime}
        duration={duration}
        onProgressBarClick={onProgressBarClick}
        formatTime={formatTime}
        songConfig={songConfig}
      />

      {/* Polaroid Strip */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 my-4 md:my-6 w-full max-w-[520px] box-border">
        <div className="bg-white p-1.5 pb-3 md:p-2.5 md:pb-5 shadow-sm border border-black/5 rounded-lg flex flex-col items-center transition-all duration-300 w-20 md:w-[110px] rotate-0 md:-rotate-4 translate-y-0 md:translate-y-1 hover:scale-105 hover:rotate-0 hover:-translate-y-2 hover:shadow-md hover:z-10">
          <SVGAssets.CatsHugging />
          <div className="font-handwritten text-[11px] md:text-base mt-1 md:mt-2 text-text-main text-center">hugs</div>
        </div>
        <div className="bg-white p-1.5 pb-3 md:p-2.5 md:pb-5 shadow-sm border border-black/5 rounded-lg flex flex-col items-center transition-all duration-300 w-20 md:w-[110px] rotate-0 md:rotate-2 translate-y-0 md:-translate-y-1 z-0 md:z-10 hover:scale-105 hover:rotate-0 hover:-translate-y-2 hover:shadow-md hover:z-20">
          <SVGAssets.CatsPlaying />
          <div className="font-handwritten text-[11px] md:text-base mt-1 md:mt-2 text-text-main text-center">high-five!</div>
        </div>
        <div className="bg-white p-1.5 pb-3 md:p-2.5 md:pb-5 shadow-sm border border-black/5 rounded-lg flex flex-col items-center transition-all duration-300 w-20 md:w-[110px] rotate-0 md:-rotate-2 translate-y-0 md:translate-y-1.5 hover:scale-105 hover:rotate-0 hover:-translate-y-2 hover:shadow-md hover:z-10">
          <SVGAssets.FlowerBasket />
          <div className="font-handwritten text-[11px] md:text-base mt-1 md:mt-2 text-text-main text-center">for you</div>
        </div>
      </div>

      <button 
        className="bg-gradient-to-br from-violet-400 to-primary-dark text-white font-bold py-3 px-6 md:py-3.5 md:px-8 rounded-full shadow-lg shadow-primary-dark/20 hover:shadow-xl hover:shadow-primary-dark/30 hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.02] transition-all text-xs md:text-sm tracking-wider uppercase inline-flex items-center gap-2 mt-4" 
        onClick={onNext}
      >
        SEE OUR LITTLE ALBUM <ArrowRight size={16} />
      </button>
    </div>
  );
}
