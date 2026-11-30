import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Image as ImageIcon } from 'lucide-react';
import Photo from './Photo';
import { BalloonBunch, Sparkle, Strokes } from './EnvelopeArt';

const ARROW_CLASS =
  'w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 bg-white rounded-full flex items-center justify-center border border-primary-light shadow-[0_6px_14px_rgba(123,89,227,0.28)] hover:scale-105 active:scale-100 transition-transform text-text-title';

const YELLOW = '#ffc52e';
const PINK = '#ff6f9f';

function TitleRibbon({ children }) {
  return (
    <div className="relative mt-1.5 mx-4 -rotate-1">
      {/* Swallow-tail ends */}
      <span className="absolute -left-4 top-2 -bottom-1.5 w-8 bg-[#cdb8f8] [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,35%_50%)]" />
      <span className="absolute -right-4 top-2 -bottom-1.5 w-8 bg-[#cdb8f8] [clip-path:polygon(0_0,100%_0,65%_50%,100%_100%,0_100%)]" />
      <p className="relative flex items-center justify-center gap-2 sm:gap-3 rounded-sm bg-[#e2d4fd] px-3 sm:px-5 py-1.5 font-handwritten text-xl sm:text-2xl leading-tight text-text-title text-center">
        <Heart size={14} fill={PINK} color={PINK} className="flex-shrink-0 -rotate-12" />
        <span className="text-balance">{children}</span>
        <Heart size={14} fill={PINK} color={PINK} className="flex-shrink-0 rotate-12" />
      </p>
    </div>
  );
}

// The strip of pink tape holding the photo card
function Tape() {
  return (
    <span
      className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-3 w-[88px] h-6 flex items-center justify-center gap-1.5 bg-[#ff9cc6]/90 [clip-path:polygon(0_0,100%_0,95%_25%,100%_50%,95%_75%,100%_100%,0_100%,5%_75%,0_50%,5%_25%)]"
      aria-hidden="true"
    >
      {[0, 1, 2, 3].map((idx) => (
        <Heart key={idx} size={10} fill="#fff" color="#fff" />
      ))}
    </span>
  );
}

export default function Album({ content, slideIndex, setSlideIndex, onNext }) {
  const { photos } = content;
  const current = photos[slideIndex];
  const touchStartX = useRef(null);

  const move = (offset) => {
    setSlideIndex((prev) => (prev + offset + photos.length) % photos.length);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const distance = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) > 40) move(distance > 0 ? -1 : 1);
  };

  return (
    <>
      <div className="album-bg" aria-hidden="true" />

      <div className="fade-in flex flex-col items-center w-full">
        <header className="flex flex-col items-center text-center">
          <div className="album-title-row">
            <BalloonBunch side="left" className="album-balloon" />
          <h1 className="relative px-5 sm:px-8 font-serif text-3xl sm:text-[40px] sm:leading-[48px] font-extrabold text-text-title text-balance">
            <Strokes className="absolute left-0 top-1 w-4 sm:w-6" color={YELLOW} />
            {content.title}
            <Strokes className="absolute right-0 top-1 w-4 sm:w-6 -scale-x-100" color={YELLOW} />
          </h1>
            <BalloonBunch side="right" className="album-balloon" />
          </div>
          <TitleRibbon>{content.subtitle}</TitleRibbon>
        </header>

        <div className="album-carousel flex items-center justify-center gap-1.5 sm:gap-[18px] w-full mt-7 sm:mt-9">
          <button type="button" className={ARROW_CLASS} onClick={() => move(-1)} aria-label="Previous photo">
            <ChevronLeft size={20} strokeWidth={3} />
          </button>

          <figure
            className="relative w-full max-w-[326px] min-w-0 touch-pan-y rounded-[22px] border-4 border-white bg-white/75 p-2.5 sm:p-4 shadow-[0_14px_32px_rgba(123,89,227,0.24)]"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => { touchStartX.current = null; }}
          >
            <Tape />
            <Sparkle className="absolute right-4 top-3 w-4 sm:w-5" />
            <Sparkle className="absolute right-2 top-9 w-2.5 sm:w-3" />

            <div className="relative mx-auto w-[88%] sm:w-[82%]">
              {/* Real photos fill a rounded square, so faces are not cut off by the circle */}
              <div
                className={`overflow-hidden border-[6px] border-[#dccdfb] bg-[#f6f1ff] ${current.src ? 'aspect-[1399/1124] rounded-2xl' : 'aspect-square rounded-full'}`}
              >
                <Photo
                  key={slideIndex}
                  src={current.src}
                  drawing={current.drawing}
                  alt={current.alt || current.caption}
                />
              </div>
              <Strokes className="absolute -left-3 sm:-left-5 bottom-3 w-4 sm:w-6 -rotate-[20deg]" color={PINK} />
              <Strokes className="absolute -right-3 sm:-right-5 bottom-3 w-4 sm:w-6 rotate-[20deg] -scale-x-100" color={PINK} />
            </div>

            <figcaption className="mt-3 min-h-[68px] flex items-center justify-center rounded-2xl bg-[#efe6ff] px-2 py-2 font-handwritten text-lg sm:text-[22px] leading-tight text-text-title text-center text-balance">
              {current.caption}
            </figcaption>
          </figure>

          <button type="button" className={ARROW_CLASS} onClick={() => move(1)} aria-label="Next photo">
            <ChevronRight size={20} strokeWidth={3} />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-4">
          {photos.map((photo, idx) => (
            <button
              key={idx}
              type="button"
              className={`w-12 h-12 sm:w-16 sm:h-16 p-0.5 rounded-xl border-[3px] bg-white shadow-[0_5px_12px_rgba(123,89,227,0.2)] transition-all duration-200 ${slideIndex === idx ? 'border-primary-dark scale-105' : 'border-white hover:-translate-y-0.5'}`}
              onClick={() => setSlideIndex(idx)}
              aria-label={photo.alt ? `Show photo ${idx + 1}: ${photo.alt}` : `Show photo ${idx + 1}`}
              aria-current={slideIndex === idx}
            >
              <span className="block w-full h-full overflow-hidden rounded-lg">
                <Photo src={photo.src} drawing={photo.drawing} alt="" />
              </span>
            </button>
          ))}
        </div>

        <div className="album-action relative w-full max-w-[326px] mt-6">
          <Strokes className="absolute -left-4 sm:-left-7 -top-3 w-4 sm:w-6 rotate-45" color={YELLOW} />
          <button
            type="button"
            onClick={onNext}
            className="w-full min-h-[52px] flex items-center justify-center gap-2.5 rounded-full border border-white/40 bg-gradient-to-b from-[#9458f6] to-[#6a2fd8] px-4 py-3 text-sm sm:text-base font-bold text-white shadow-[0_5px_0_#4c1fa8,0_12px_22px_rgba(106,47,216,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#4c1fa8] transition-all"
          >
            <ImageIcon size={22} className="flex-shrink-0" />
            {content.button}
            <ArrowRight size={18} className="flex-shrink-0" />
          </button>
        </div>
      </div>
    </>
  );
}
