import React, { useState, useRef, useEffect } from 'react';
import { SVGAssets } from './components/SVGAssets';
import Envelope from './components/Envelope';
import Dashboard from './components/Dashboard';
import Album from './components/Album';
import Adore from './components/Adore';
import LoveLetter from './components/LoveLetter';

// Gift App Master configuration — edit this to customize!
const GIFT_CONFIG = {
  song: {
    title: "Our Song",
    subtitle: "A TRACK THAT'S JUST US",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
  letter: {
    title: "My darling,",
    body: [
      "I'm better with actions than with words, so I made you a little page instead — a song, our pictures, and a few things I mean with my whole heart.",
      "thank you for being the calm in my chaos and the spark in my ordinary. for the late-night talks, the terrible puns, and the way you always know when I need a hug before I do.",
      "I hope today feels soft and warm and completely yours. I hope you feel even a fraction of how much you're adored. and I hope you always know — even on the days I forget to say it — I choose you, every single time."
    ],
    signature: "— YOUR PERSON",
    badge: "WITH ALL MY LOVE - ME"
  },
  adoreReasons: [
    { text: "you feel like home", icon: SVGAssets.FlowerPink },
    { text: "your laugh is my favourite sound", icon: SVGAssets.FlowerCherry },
    { text: "you make ordinary days magic", icon: SVGAssets.FlowerTulip },
    { text: "you're my calm and my spark", icon: SVGAssets.FlowerPurple },
    { text: "you make me want to be better", icon: SVGAssets.FlowerOrange },
    { text: "it's you. it's always you.", icon: SVGAssets.FlowerDaisy }
  ],
  carouselSlides: [
    {
      index: "01 / 03",
      caption: "Our laughs, hello kitties & pink blossoms 🌸",
      component: SVGAssets.HelloKitty
    },
    {
      index: "02 / 03",
      caption: "You & me, double the fun, high-fives forever 💫",
      component: SVGAssets.CatsPlaying
    },
    {
      index: "03 / 03",
      caption: "I'd choose this — us, exactly like this — every time. ♥",
      component: SVGAssets.CatRose
    }
  ]
};

function App() {
  const [screen, setScreen] = useState('envelope');
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  // Load selected flower from localStorage on init
  const [clickedFlowerIdx, setClickedFlowerIdx] = useState(() => {
    const saved = localStorage.getItem('loveNote_selectedFlower');
    return saved !== null ? Number(saved) : null;
  });

  const audioRef = useRef(null);

  // Persist selected flower to localStorage whenever it changes
  const handleSetClickedFlower = (idx) => {
    setClickedFlowerIdx(idx);
    if (idx === null) {
      localStorage.removeItem('loveNote_selectedFlower');
    } else {
      localStorage.setItem('loveNote_selectedFlower', String(idx));
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) setDuration(audioRef.current.duration || 135);
  };

  const handleProgressBarClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    if (audioRef.current && duration) {
      audioRef.current.currentTime = pct * duration;
      setCurrentTime(pct * duration);
    }
  };

  const formatTime = (t) => {
    if (isNaN(t) || !isFinite(t)) return "0:00";
    const m = Math.floor(t / 60), s = Math.floor(t % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleEnvelopeOpen = () => {
    if (isEnvelopeOpen) return;
    setIsEnvelopeOpen(true);
    setTimeout(() => setScreen('dashboard'), 1800);
  };

  const handleReset = () => {
    setIsEnvelopeOpen(false);
    setIsPlaying(false);
    if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; }
    setCurrentTime(0);
    setSlideIndex(0);
    handleSetClickedFlower(null);
    setScreen('envelope');
  };

  return (
    /* Full viewport centered wrapper with dot-grid background */
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f0ecfd] [background-image:radial-gradient(#ded7f9_1.5px,transparent_1.5px)] [background-size:24px_24px] px-3 py-6 font-sans">

      <audio
        ref={audioRef}
        src={GIFT_CONFIG.song.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        loop
      />

      {/* The main glass card  */}
      <div className="relative w-full max-w-[680px] bg-white/90 backdrop-blur-md rounded-[28px] sm:rounded-[36px] border border-white/70 shadow-[0_20px_60px_rgba(123,89,227,0.1),inset_0_0_0_2px_rgba(255,255,255,0.5)] px-4 py-8 sm:px-8 sm:py-10 overflow-hidden flex flex-col items-center fade-in">

        {/* Decorative corner emoji flowers */}
        <span className="absolute top-4 left-4 text-xl float-item pointer-events-none select-none">🌸</span>
        <span className="absolute top-4 right-4 text-xl float-item pointer-events-none select-none" style={{ animationDelay: '2s' }}>🌼</span>
        <span className="absolute bottom-4 left-4 text-xl float-item pointer-events-none select-none" style={{ animationDelay: '4s' }}>🌷</span>
        <span className="absolute bottom-4 right-4 text-xl float-item pointer-events-none select-none" style={{ animationDelay: '1s' }}>🌹</span>

        {screen === 'envelope' && (
          <Envelope isOpen={isEnvelopeOpen} onOpen={handleEnvelopeOpen} />
        )}

        {screen === 'dashboard' && (
          <Dashboard
            onNext={() => setScreen('album')}
            onBack={() => { setIsEnvelopeOpen(false); setScreen('envelope'); }}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            currentTime={currentTime}
            duration={duration}
            onProgressBarClick={handleProgressBarClick}
            formatTime={formatTime}
            songConfig={GIFT_CONFIG.song}
          />
        )}

        {screen === 'album' && (
          <Album
            slidesConfig={GIFT_CONFIG.carouselSlides}
            slideIndex={slideIndex}
            setSlideIndex={setSlideIndex}
            onNext={() => setScreen('adore')}
            onBack={() => setScreen('dashboard')}
          />
        )}

        {screen === 'adore' && (
          <Adore
            adoreConfig={GIFT_CONFIG.adoreReasons}
            clickedIdx={clickedFlowerIdx}
            setClickedIdx={handleSetClickedFlower}
            onNext={() => setScreen('letter')}
            onBack={() => setScreen('album')}
          />
        )}

        {screen === 'letter' && (
          <LoveLetter
            letterConfig={GIFT_CONFIG.letter}
            adoreConfig={GIFT_CONFIG.adoreReasons}
            selectedFlowerIdx={clickedFlowerIdx}
            onReset={handleReset}
            onBack={() => setScreen('adore')}
          />
        )}
      </div>
    </div>
  );
}

export default App;
