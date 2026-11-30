import React, { useState, useRef, useEffect } from 'react';
import { NOTE } from './config';
import Envelope from './components/Envelope';
import Dashboard from './components/Dashboard';
import Album from './components/Album';
import Adore from './components/Adore';
import Cake from './components/Cake';
import LoveLetter from './components/LoveLetter';
import { TopBar } from './components/ui';

// The pages after the envelope, in order
const STEPS = ['hello', 'album', 'reasons', 'cake', 'letter'];
const SCREEN_IMAGES = {
  hello: ['/sec-bg.webp', '/last-img.webp'],
  album: ['/third-bg-img.webp', ...NOTE.album.photos.map(({ src }) => src).filter(Boolean)],
  reasons: ['/fourth-bg.webp', '/flower.webp'],
  cake: ['/five-bg.webp'],
  letter: ['/six-bg.webp', '/screen-six-box.webp', '/last-icon.webp', '/last-img.webp'],
};
const FLOWER_KEY = 'birthdayNote_selectedFlower';
const HISTORY_KEY = 'birthdayNoteScreen';

const readHistoryScreen = () => {
  const saved = window.history.state?.[HISTORY_KEY];
  return STEPS.includes(saved) ? saved : 'envelope';
};

const readSavedFlower = () => {
  const saved = localStorage.getItem(FLOWER_KEY);
  if (saved === null) return null;
  return NOTE.reasons.list[Number(saved)] ? Number(saved) : null;
};

function App() {
  const [screen, setScreen] = useState(readHistoryScreen);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedFlower, setSelectedFlower] = useState(readSavedFlower);

  const audioRef = useRef(null);
  const step = STEPS.indexOf(screen);
  const hasOpenedEnvelope = step >= 0;
  const isAlbum = screen === 'album';
  const isReasons = screen === 'reasons';
  const isCake = screen === 'cake';
  const isLetter = screen === 'letter';
  // These pages have a picture background with its own corner decorations
  const hasArtBackground = screen === 'hello' || isAlbum || isReasons || isCake || isLetter;

  const navigateTo = (nextScreen) => {
    window.history.pushState({ ...window.history.state, [HISTORY_KEY]: nextScreen }, '');
    setScreen(nextScreen);
  };

  useEffect(() => {
    const handlePopState = () => {
      const nextScreen = readHistoryScreen();
      if (nextScreen === 'envelope') setIsEnvelopeOpen(false);
      setScreen(nextScreen);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (selectedFlower === null) {
      localStorage.removeItem(FLOWER_KEY);
    } else {
      localStorage.setItem(FLOWER_KEY, String(selectedFlower));
    }
  }, [selectedFlower]);

  // Let the envelope finish opening before moving on
  useEffect(() => {
    if (screen !== 'envelope' || !isEnvelopeOpen) return undefined;
    const timer = setTimeout(() => navigateTo('hello'), 1400);
    return () => clearTimeout(timer);
  }, [screen, isEnvelopeOpen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  useEffect(() => {
    const images = SCREEN_IMAGES[STEPS[step + 1]];
    if (!images) return;

    for (const src of images) {
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = src;
    }
  }, [step]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!hasOpenedEnvelope) {
      audio.pause();
      return undefined;
    }

    let resumeOnReturn = document.hidden;
    const pauseForBackground = () => {
      resumeOnReturn ||= !audio.paused;
      audio.pause();
    };
    const handleVisibility = () => {
      if (document.hidden) {
        pauseForBackground();
      } else if (resumeOnReturn) {
        resumeOnReturn = false;
        audio.play().catch(() => {});
      }
    };

    if (!document.hidden) audio.play().catch(() => {});
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', pauseForBackground);
    window.addEventListener('pageshow', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', pauseForBackground);
      window.removeEventListener('pageshow', handleVisibility);
      audio.pause();
    };
  }, [hasOpenedEnvelope]);

  // The play button also works when the browser blocks autoplay.
  const playMusic = () => {
    audioRef.current?.play().catch(() => setIsPlaying(false));
  };

  const toggleMusic = () => {
    if (audioRef.current?.paused) {
      playMusic();
    } else {
      audioRef.current?.pause();
    }
  };

  const seekMusic = (time) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const openEnvelope = () => {
    if (isEnvelopeOpen) return;
    setIsEnvelopeOpen(true);
  };

  const goBack = () => window.history.back();

  const goNext = () => navigateTo(STEPS[step + 1]);

  const startAgain = () => {
    audioRef.current?.pause();
    seekMusic(0);
    setSlideIndex(0);
    setSelectedFlower(null);
    window.history.go(-(step + 1));
  };

  return (
    <main className="note-layout min-h-screen w-full flex items-center justify-center px-3 py-6 font-sans">
      <audio
        ref={audioRef}
        src={NOTE.song.url}
        preload="metadata"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      <div
        data-screen={screen}
        className={`relative w-full max-w-[680px] bg-white/90 backdrop-blur-md rounded-[28px] sm:rounded-[36px] border border-white/70 shadow-[0_20px_60px_rgba(123,89,227,0.1),inset_0_0_0_2px_rgba(255,255,255,0.5)] px-4 sm:px-8 overflow-hidden flex flex-col items-center fade-in ${isLetter ? 'letter-panel' : isCake ? 'cake-panel' : isReasons ? 'reasons-panel' : isAlbum ? 'pt-3 pb-20 sm:pb-[72px]' : 'pt-6 pb-10 sm:pt-8 sm:pb-12'}`}
      >
        {!hasArtBackground && (
          <>
            <span className="absolute z-10 bottom-4 left-4 text-xl pointer-events-none select-none" aria-hidden="true">🎈</span>
            <span className="absolute z-10 bottom-4 right-4 text-xl pointer-events-none select-none" aria-hidden="true">🧁</span>
          </>
        )}

        {step >= 0 && (
          <TopBar
            onBack={goBack}
            step={step}
            totalSteps={STEPS.length}
            isPlaying={isPlaying}
            onToggleMusic={toggleMusic}
            raised={isAlbum || isReasons || isCake || isLetter}
          />
        )}

        {screen === 'envelope' && (
          <Envelope
            content={NOTE.envelope}
            seal={NOTE.friendName.trim().charAt(0).toUpperCase()}
            isOpen={isEnvelopeOpen}
            onOpen={openEnvelope}
          />
        )}

        {screen === 'hello' && (
          <Dashboard
            content={NOTE.hello}
            song={NOTE.song}
            isPlaying={isPlaying}
            onToggleMusic={toggleMusic}
            currentTime={currentTime}
            duration={duration}
            onSeek={seekMusic}
            onNext={goNext}
          />
        )}

        {screen === 'album' && (
          <Album
            content={NOTE.album}
            slideIndex={slideIndex}
            setSlideIndex={setSlideIndex}
            onNext={goNext}
          />
        )}

        {screen === 'reasons' && (
          <Adore
            content={NOTE.reasons}
            selectedIdx={selectedFlower}
            onSelect={setSelectedFlower}
            onNext={goNext}
          />
        )}

        {screen === 'cake' && <Cake content={NOTE.cake} onNext={goNext} />}

        {screen === 'letter' && (
          <LoveLetter
            content={NOTE.letter}
            chosenReason={NOTE.reasons.list[selectedFlower]}
            onReset={startAgain}
          />
        )}
      </div>
    </main>
  );
}

export default App;
