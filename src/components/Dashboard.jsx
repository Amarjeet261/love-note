import React from 'react';
import { Heart, MessageCircle, PhoneCall, Video } from 'lucide-react';
import { Strokes, Underline } from './EnvelopeArt';
// import MusicPlayer from './MusicPlayer';
import './Dashboard.css';

const STICKERS = [MessageCircle, PhoneCall, Video];

export default function Dashboard({
  content,
  // song,
  // isPlaying,
  // onToggleMusic,
  // currentTime,
  // duration,
  // onSeek,
  onNext,
}) {
  return (
    <>
      <div className="hello-bg" aria-hidden="true" />

      <div className="hello-content fade-in">
        <div className="hello-portrait" aria-hidden="true">
          <Heart className="hello-portrait-heart" size={18} />
          <img src="/last-img.webp" alt="" width={1254} height={1254} />
          <Heart className="hello-portrait-heart" size={18} />
        </div>

        <header className="hello-heading">
          <h1>
            <Strokes className="hello-rays" />
            <span>{content.title} <Heart className="hello-title-heart" size={19} fill="currentColor" aria-hidden="true" /></span>
            <Strokes className="hello-rays -scale-x-100" />
          </h1>
          <p>{content.subtitle} <span aria-hidden="true">&#10024;</span></p>
          <Underline className="hello-underline" />
        </header>

        <div className="hello-message">
          {content.message.map((paragraph, idx) => (
            <React.Fragment key={paragraph}>
              {idx === 2 && <div className="hello-divider" aria-hidden="true"><Heart size={14} /></div>}
              <p>{paragraph}</p>
            </React.Fragment>
          ))}
        </div>

        {/* <MusicPlayer
          song={song}
          isPlaying={isPlaying}
          onToggle={onToggleMusic}
          currentTime={currentTime}
          duration={duration}
          onSeek={onSeek}
        /> */}

        <div className="hello-memory-cards">
          {STICKERS.map((Icon, idx) => (
            <figure key={content.stickers[idx]}>
              <div className="hello-memory-icon" aria-hidden="true">
                <Icon size={36} strokeWidth={1.7} />
              </div>
              <figcaption>{content.stickers[idx]}</figcaption>
            </figure>
          ))}
        </div>

        <button className="hello-next" type="button" onClick={onNext}>
          {content.button} <Heart size={15} fill="currentColor" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
