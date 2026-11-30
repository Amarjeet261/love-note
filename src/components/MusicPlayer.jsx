import React from 'react';
import { Play, Pause } from 'lucide-react';
import { SVGAssets } from './SVGAssets';

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = String(Math.floor(seconds % 60)).padStart(2, '0');
  return `${mins}:${secs}`;
};

export default function MusicPlayer({ song, isPlaying, onToggle, currentTime, duration, onSeek }) {
  const length = Number.isFinite(duration) ? duration : 0;

  return (
    <div className="note-player bg-white border border-primary-light rounded-3xl p-3.5 md:p-5 w-full max-w-[440px] shadow-sm flex items-center gap-3 md:gap-4 my-5">
      <div className="w-12 h-12 md:w-[60px] md:h-[60px] rounded-xl overflow-hidden shadow-sm flex-shrink-0">
        <SVGAssets.CatsHugging />
      </div>
      <div className="flex-grow min-w-0 text-left">
        <div className="font-bold text-text-title text-sm md:text-[15px]">{song.title}</div>
        <div className="text-xs text-primary-dark">{song.subtitle}</div>
        <input
          type="range"
          className="w-full mt-2 accent-primary-dark cursor-pointer"
          min="0"
          max={length}
          step="0.1"
          value={Math.min(currentTime, length)}
          onChange={(e) => onSeek(Number(e.target.value))}
          disabled={!length}
          aria-label="Song position"
        />
        <div className="flex justify-between text-[10px] text-text-sub font-medium">
          <span>{formatTime(currentTime)}</span>
          <span>{length ? formatTime(length) : '--:--'}</span>
        </div>
      </div>
      <button
        type="button"
        className="w-10 h-10 rounded-full bg-primary-dark text-white flex items-center justify-center shadow-md hover:scale-105 active:scale-100 transition-transform flex-shrink-0"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause song' : 'Play song'}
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
