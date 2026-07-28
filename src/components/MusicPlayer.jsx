import React from 'react';
import { Play, Pause } from 'lucide-react';
import { SVGAssets } from './SVGAssets';

export default function MusicPlayer({ 
  isPlaying, 
  setIsPlaying, 
  currentTime, 
  duration, 
  onProgressBarClick, 
  formatTime,
  songConfig
}) {
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-white/90 border border-white/90 rounded-3xl p-3.5 md:p-5 w-full max-w-[440px] shadow-sm flex items-center gap-4 my-4 box-border">
      <div className="w-12 h-12 md:w-[60px] md:h-[60px] rounded-xl overflow-hidden shadow-sm bg-gray-50 flex-shrink-0">
        <SVGAssets.CatsHugging />
      </div>
      <div className="flex-grow text-left">
        <div className="font-bold text-text-title text-sm md:text-[15px] mb-0.5">{songConfig.title}</div>
        <div className="text-[9px] md:text-[10px] tracking-widest uppercase text-primary-dark font-bold">{songConfig.subtitle}</div>
        <div className="w-full bg-primary-brand/10 h-[5px] rounded-full mt-2 relative cursor-pointer overflow-hidden" onClick={onProgressBarClick}>
          <div 
            className="h-full bg-gradient-to-r from-primary-brand to-accent-pink rounded-full transition-[width] duration-100 linear" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-[9px] text-text-sub mt-1.5 font-medium">
          <span>{formatTime(currentTime)}</span>
          <span>{duration ? formatTime(duration) : '--:--'}</span>
        </div>
      </div>
      <button 
        className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-primary-brand to-primary-dark text-white flex items-center justify-center cursor-pointer shadow-md hover:scale-105 active:scale-100 transition-transform flex-shrink-0" 
        onClick={() => setIsPlaying(!isPlaying)} 
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          <Pause size={18} fill="currentColor" />
        ) : (
          <Play size={18} fill="currentColor" className="ml-0.5" />
        )}
      </button>
    </div>
  );
}
