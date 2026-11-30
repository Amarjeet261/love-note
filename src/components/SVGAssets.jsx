import React from 'react';

// Cute inline SVG Drawings so that the app looks beautiful immediately
export const SVGAssets = {
  // Chibi puppy covering face
  PuppyHiding: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ maxHeight: '120px' }}>
      <circle cx="50" cy="50" r="45" fill="#FFF5F5" stroke="#FFE3E3" strokeWidth="2" />
      {/* Dog ears */}
      <path d="M25 25 C15 35 15 55 22 60 C25 62 28 55 28 45 Z" fill="#E2C9B6" />
      <path d="M75 25 C85 35 85 55 78 60 C75 62 72 55 72 45 Z" fill="#E2C9B6" />
      {/* Dog Head */}
      <circle cx="50" cy="48" r="28" fill="#F4EAE1" />
      {/* Eyes peeking */}
      <ellipse cx="40" cy="45" rx="3" ry="2" fill="#5A4A42" />
      <ellipse cx="60" cy="45" rx="3" ry="2" fill="#5A4A42" />
      {/* Cheeks */}
      <circle cx="36" cy="52" r="3" fill="#FFB4B4" opacity="0.8" />
      <circle cx="64" cy="52" r="3" fill="#FFB4B4" opacity="0.8" />
      {/* Dog Nose & Mouth */}
      <ellipse cx="50" cy="51" rx="3" ry="2" fill="#5A4A42" />
      <path d="M48 54 Q50 56 52 54" fill="none" stroke="#5A4A42" strokeWidth="1.5" strokeLinecap="round" />
      {/* Paws covering eyes */}
      <ellipse cx="38" cy="45" rx="6" ry="8" fill="#FFF5F5" stroke="#E2C9B6" strokeWidth="1.5" />
      <ellipse cx="62" cy="45" rx="6" ry="8" fill="#FFF5F5" stroke="#E2C9B6" strokeWidth="1.5" />
      <path d="M38 41 L38 45 M62 41 L62 45" stroke="#E2C9B6" strokeWidth="1" />
      {/* Cute Hearts */}
      <path d="M18 15 C15 10, 10 12, 10 17 C10 23, 18 28, 18 28 C18 28, 26 23, 26 17 C26 12, 21 10, 18 15 Z" fill="#FF8fa3" transform="scale(0.6) translate(15, 10)" />
      <path d="M18 15 C15 10, 10 12, 10 17 C10 23, 18 28, 18 28 C18 28, 26 23, 26 17 C26 12, 21 10, 18 15 Z" fill="#FF8fa3" transform="scale(0.4) translate(175, 40)" />
    </svg>
  ),

  // Hello Kitty Style Avatar
  HelloKitty: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <defs>
        <clipPath id="circleClip">
          <circle cx="50" cy="50" r="46" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#FFF" stroke="#E8E3FF" strokeWidth="3" />
      <g clipPath="url(#circleClip)">
        <rect width="100" height="100" fill="#FBF8FF" />
        {/* Hello Kitty Head */}
        <ellipse cx="50" cy="55" rx="34" ry="26" fill="#FFF" stroke="#6B599C" strokeWidth="2" />
        {/* Kitty Ears */}
        <path d="M22 41 L14 20 Q22 25 30 35" fill="#FFF" stroke="#6B599C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M78 41 L86 20 Q78 25 70 35" fill="#FFF" stroke="#6B599C" strokeWidth="2" strokeLinejoin="round" />
        {/* Bow */}
        <circle cx="28" cy="28" r="6" fill="#FF7597" stroke="#6B599C" strokeWidth="2" />
        <path d="M28 28 L20 22 C18 24, 18 30, 22 32 Z" fill="#FF8FA3" stroke="#6B599C" strokeWidth="2" />
        <path d="M28 28 L36 22 C38 24, 38 30, 34 32 Z" fill="#FF8FA3" stroke="#6B599C" strokeWidth="2" />
        {/* Eyes */}
        <ellipse cx="38" cy="53" rx="2.5" ry="3.5" fill="#6B599C" />
        <ellipse cx="62" cy="53" rx="2.5" ry="3.5" fill="#6B599C" />
        {/* Nose */}
        <ellipse cx="50" cy="58" rx="3" ry="2" fill="#FFE57F" stroke="#6B599C" strokeWidth="1.5" />
        {/* Whiskers */}
        <path d="M15 54 L5 53 M16 59 L4 60 M17 64 L6 67" stroke="#6B599C" strokeWidth="2" strokeLinecap="round" />
        <path d="M85 54 L95 53 M84 59 L96 60 M83 64 L94 67" stroke="#6B599C" strokeWidth="2" strokeLinecap="round" />
        {/* Tulip/Flower in paw */}
        <g transform="translate(42, 68) scale(0.6)">
          <path d="M10 25 L10 5" stroke="#71B26D" strokeWidth="3" />
          <path d="M10 5 C5 -3, -3 2, 10 15 C23 2, 15 -3, 10 5" fill="#FF7597" stroke="#6B599C" strokeWidth="1.5" />
          <path d="M10 20 C10 20, 2 17, 3 12" fill="none" stroke="#71B26D" strokeWidth="2" />
        </g>
      </g>
    </svg>
  ),

  // Peach & Goma Cute Hugging Cats
  CatsHugging: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#FFFBFB" />
      {/* Grey Cat (Goma) */}
      <ellipse cx="38" cy="55" rx="20" ry="18" fill="#DDD" />
      <path d="M22 44 L16 30 L30 40" fill="#DDD" />
      <path d="M54 44 L60 30 L46 40" fill="#DDD" />
      
      {/* White Cat (Peach) */}
      <ellipse cx="58" cy="55" rx="20" ry="18" fill="#FFF" stroke="#DDD" strokeWidth="1" />
      <path d="M42 44 L36 30 L50 40" fill="#FFF" stroke="#DDD" strokeWidth="1" />
      <path d="M74 44 L80 30 L66 40" fill="#FFF" stroke="#DDD" strokeWidth="1" />
      
      {/* Hugging Arms */}
      <ellipse cx="44" cy="58" rx="8" ry="4" fill="#FFF" stroke="#DDD" strokeWidth="1" />
      <ellipse cx="50" cy="58" rx="8" ry="4" fill="#DDD" />

      {/* Eyes & Mouths */}
      <circle cx="62" cy="52" r="2" fill="#555" />
      <circle cx="70" cy="52" r="2" fill="#555" />
      <path d="M64 56 Q66 58 68 56" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="28" cy="52" r="2" fill="#555" />
      <circle cx="36" cy="52" r="2" fill="#555" />
      <path d="M30 56 Q32 58 34 56" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" />

      {/* Rosy Cheeks */}
      <circle cx="58" cy="54" r="2.5" fill="#FFAEC9" />
      <circle cx="74" cy="54" r="2.5" fill="#FFAEC9" />
      <circle cx="24" cy="54" r="2.5" fill="#FFAEC9" />
      <circle cx="40" cy="54" r="2.5" fill="#FFAEC9" />

      {/* Red Floating Heart */}
      <path d="M50 30 C48 26, 44 26, 44 30 C44 34, 50 38, 50 38 C50 38, 56 34, 56 30 C56 26, 52 26, 50 30 Z" fill="#FF5E7E" />
    </svg>
  ),

  // Peach & Goma playing
  CatsPlaying: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#FFFBFB" />
      {/* White Cat */}
      <circle cx="30" cy="55" r="18" fill="#FFF" stroke="#EEE" strokeWidth="1" />
      <path d="M16 42 L12 28 L24 40" fill="#FFF" stroke="#EEE" strokeWidth="1" />
      <path d="M44 42 L48 28 L36 40" fill="#FFF" stroke="#EEE" strokeWidth="1" />
      <circle cx="24" cy="52" r="2" fill="#444" />
      <circle cx="34" cy="52" r="2" fill="#444" />
      <path d="M27 55 Q29 57 31 55" fill="none" stroke="#444" strokeWidth="1.5" />
      <circle cx="20" cy="54" r="2" fill="#FFAEC9" />
      <circle cx="38" cy="54" r="2" fill="#FFAEC9" />

      {/* Grey Cat */}
      <circle cx="70" cy="55" r="18" fill="#E6E6E6" />
      <path d="M56 42 L52 28 L64 40" fill="#E6E6E6" />
      <path d="M84 42 L88 28 L76 40" fill="#E6E6E6" />
      <circle cx="66" cy="52" r="2" fill="#444" />
      <circle cx="76" cy="52" r="2" fill="#444" />
      <path d="M69 55 Q71 57 73 55" fill="none" stroke="#444" strokeWidth="1.5" />
      <circle cx="62" cy="54" r="2" fill="#FFAEC9" />
      <circle cx="80" cy="54" r="2" fill="#FFAEC9" />

      {/* High-Five */}
      <ellipse cx="44" cy="50" rx="5" ry="3" fill="#FFF" stroke="#EEE" strokeWidth="1" transform="rotate(-15, 44, 50)" />
      <ellipse cx="56" cy="48" rx="5" ry="3" fill="#E6E6E6" transform="rotate(15, 56, 48)" />
      <path d="M50 42 L52 47 L57 49 L52 51 L50 56 L48 51 L43 49 L48 47 Z" fill="#FFE57F" />
    </svg>
  ),

  // Basket of flowers
  FlowerBasket: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#FFFBFB" />
      <path d="M25 60 C25 25, 75 25, 75 60" fill="none" stroke="#A0785C" strokeWidth="4" />
      <g transform="translate(15, 38)">
        <circle cx="20" cy="15" r="8" fill="#FF8FA3" />
        <circle cx="15" cy="8" r="8" fill="#FF7597" />
        <circle cx="25" cy="8" r="8" fill="#FF7597" />
        <circle cx="10" cy="15" r="8" fill="#FF8FA3" />
        <circle cx="30" cy="15" r="8" fill="#FF8FA3" />
        <circle cx="20" cy="20" r="8" fill="#FF8FA3" />
        <circle cx="20" cy="13" r="5" fill="#FFE57F" />
        <circle cx="50" cy="15" r="8" fill="#FF8FA3" />
        <circle cx="45" cy="8" r="8" fill="#FF7597" />
        <circle cx="55" cy="8" r="8" fill="#FF7597" />
        <circle cx="40" cy="15" r="8" fill="#FF8FA3" />
        <circle cx="60" cy="15" r="8" fill="#FF8FA3" />
        <circle cx="50" cy="20" r="8" fill="#FF8FA3" />
        <circle cx="50" cy="13" r="5" fill="#FFE57F" />
      </g>
      <path d="M20 55 L25 85 Q50 90 75 85 L80 55 Z" fill="#BE9071" stroke="#A0785C" strokeWidth="2" />
      <path d="M25 65 L75 65 M27 75 L73 75 M22 55 Q50 60 78 55" fill="none" stroke="#A0785C" strokeWidth="1.5" />
      <path d="M35 55 L40 85 M50 55 L50 88 M65 55 L60 85" fill="none" stroke="#A0785C" strokeWidth="1.5" />
    </svg>
  ),

  // Cat holding a Red Rose
  CatRose: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#FFFBFB" />
      <ellipse cx="50" cy="62" rx="22" ry="20" fill="#FFF" stroke="#E6E6E6" strokeWidth="1" />
      <circle cx="50" cy="46" r="20" fill="#FFF" stroke="#E6E6E6" strokeWidth="1" />
      <path d="M33 34 L25 15 Q35 22 41 30" fill="#FFF" stroke="#E6E6E6" strokeWidth="1" />
      <path d="M67 34 L75 15 Q65 22 59 30" fill="#FFF" stroke="#E6E6E6" strokeWidth="1" />
      <circle cx="43" cy="43" r="2.5" fill="#444" />
      <circle cx="57" cy="43" r="2.5" fill="#444" />
      <path d="M47 48 Q50 50 53 48" fill="none" stroke="#444" strokeWidth="1.5" />
      <circle cx="37" cy="46" r="3" fill="#FFC0CB" />
      <circle cx="63" cy="46" r="3" fill="#FFC0CB" />
      <g transform="translate(38, 52) rotate(-15)">
        <path d="M10 10 L10 32" stroke="#4C8A48" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M10 20 Q18 20 18 16" fill="none" stroke="#4C8A48" strokeWidth="2" />
        <circle cx="10" cy="8" r="8" fill="#E60033" />
        <circle cx="6" cy="6" r="6" fill="#FF3366" />
        <circle cx="14" cy="6" r="6" fill="#FF3366" />
        <circle cx="10" cy="4" r="5" fill="#FF6688" />
      </g>
      <circle cx="42" cy="62" r="4.5" fill="#FFF" stroke="#E6E6E6" strokeWidth="1" />
      <circle cx="58" cy="62" r="4.5" fill="#FFF" stroke="#E6E6E6" strokeWidth="1" />
    </svg>
  ),

  // Tulips Bouquet
  Tulips: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#FFFBFB" />
      <path d="M35 75 L50 40 M50 75 L50 35 M65 75 L50 45" stroke="#71B26D" strokeWidth="2.5" />
      <g transform="translate(32, 22)">
        <path d="M10 18 C5 10, 0 13, 10 25 C20 13, 15 10, 10 18" fill="#FF7597" stroke="#E63956" strokeWidth="0.5" />
      </g>
      <g transform="translate(42, 12)">
        <path d="M10 18 C5 10, 0 13, 10 25 C20 13, 15 10, 10 18" fill="#B19FFB" stroke="#8A6EE2" strokeWidth="0.5" />
      </g>
      <g transform="translate(52, 26)">
        <path d="M10 18 C5 10, 0 13, 10 25 C20 13, 15 10, 10 18" fill="#FFB74D" stroke="#EF6C00" strokeWidth="0.5" />
      </g>
      <ellipse cx="50" cy="62" rx="6" ry="3" fill="none" stroke="#E63956" strokeWidth="2.5" />
      <path d="M47 64 L38 78 M53 64 L62 78" fill="none" stroke="#E63956" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),

  // Cute frog saying "ILYSM"
  FrogILYSM: () => (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <rect width="100" height="100" fill="#FFFBFB" />
      <ellipse cx="50" cy="60" rx="26" ry="20" fill="#A1D982" />
      <circle cx="36" cy="42" r="9" fill="#A1D982" />
      <circle cx="64" cy="42" r="9" fill="#A1D982" />
      <circle cx="36" cy="42" r="4.5" fill="#444" />
      <circle cx="64" cy="42" r="4.5" fill="#444" />
      <circle cx="34" cy="40" r="1.5" fill="#FFF" />
      <circle cx="62" cy="40" r="1.5" fill="#FFF" />
      <circle cx="28" cy="56" r="4.5" fill="#FF9E9E" opacity="0.8" />
      <circle cx="72" cy="56" r="4.5" fill="#FF9E9E" opacity="0.8" />
      <path d="M43 56 Q50 62 57 56" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round" />
      <rect x="25" y="74" width="50" height="18" rx="8" fill="#FFF" stroke="#A1D982" strokeWidth="1.5" />
      <text x="50" y="86" textAnchor="middle" fill="#56863C" fontSize="9" fontWeight="bold" fontFamily="monospace">
        I L Y S M !
      </text>
      <path d="M18 25 C16 22, 13 22, 13 25 C13 28, 18 31, 18 31 C18 31, 23 28, 23 25 C23 22, 20 22, 18 25 Z" fill="#FF5E7E" />
      <path d="M82 20 C80 17, 77 17, 77 20 C77 23, 82 26, 82 26 C82 26, 87 23, 87 20 C87 17, 84 17, 82 20 Z" fill="#FF5E7E" />
    </svg>
  ),

  // Flower Icons for Grid
  FlowerPink: () => (
    <svg viewBox="0 0 40 40" width="40" height="40">
      <g fill="#FFAEC9">
        <circle cx="20" cy="12" r="6" />
        <circle cx="20" cy="28" r="6" />
        <circle cx="12" cy="20" r="6" />
        <circle cx="28" cy="20" r="6" />
        <circle cx="14" cy="14" r="6" />
        <circle cx="26" cy="14" r="6" />
        <circle cx="14" cy="26" r="6" />
        <circle cx="26" cy="26" r="6" />
      </g>
      <circle cx="20" cy="20" r="7" fill="#FFE57F" />
    </svg>
  ),

  FlowerCherry: () => (
    <svg viewBox="0 0 40 40" width="40" height="40">
      <g fill="#FF7597">
        <circle cx="20" cy="10" r="7" />
        <circle cx="20" cy="30" r="7" />
        <circle cx="10" cy="20" r="7" />
        <circle cx="30" cy="20" r="7" />
      </g>
      <circle cx="20" cy="20" r="5" fill="#FFF5F5" />
      <circle cx="20" cy="20" r="2.5" fill="#FFD54F" />
    </svg>
  ),

  FlowerTulip: () => (
    <svg viewBox="0 0 40 40" width="40" height="40">
      <path d="M20 34 L20 22" stroke="#71B26D" strokeWidth="2.5" />
      <path d="M20 22 C14 12, 6 18, 20 32 C34 18, 26 12, 20 22" fill="#B19FFB" />
      <path d="M20 22 C17 17, 13 18, 20 28 C27 18, 23 17, 20 22" fill="#8A6EE2" />
    </svg>
  ),

  FlowerPurple: () => (
    <svg viewBox="0 0 40 40" width="40" height="40">
      <g fill="#D1C4E9">
        <circle cx="20" cy="11" r="5.5" />
        <circle cx="20" cy="29" r="5.5" />
        <circle cx="11" cy="20" r="5.5" />
        <circle cx="29" cy="20" r="5.5" />
        <circle cx="14" cy="14" r="5.5" />
        <circle cx="26" cy="26" r="5.5" />
        <circle cx="14" cy="26" r="5.5" />
        <circle cx="26" cy="14" r="5.5" />
      </g>
      <circle cx="20" cy="20" r="6" fill="#8E24AA" />
      <circle cx="20" cy="20" r="3" fill="#E1BEE7" />
    </svg>
  ),

  FlowerOrange: () => (
    <svg viewBox="0 0 40 40" width="40" height="40">
      <g fill="#FFB74D">
        <circle cx="20" cy="12" r="6" />
        <circle cx="20" cy="28" r="6" />
        <circle cx="12" cy="20" r="6" />
        <circle cx="28" cy="20" r="6" />
        <circle cx="14" cy="14" r="5" />
        <circle cx="26" cy="26" r="5" />
        <circle cx="14" cy="26" r="5" />
        <circle cx="26" cy="14" r="5" />
      </g>
      <circle cx="20" cy="20" r="5.5" fill="#F57C00" />
    </svg>
  ),

  FlowerDaisy: () => (
    <svg viewBox="0 0 40 40" width="40" height="40">
      <g fill="#FFF" stroke="#B7A8E6" strokeWidth="1">
        <circle cx="20" cy="11" r="5" />
        <circle cx="20" cy="29" r="5" />
        <circle cx="11" cy="20" r="5" />
        <circle cx="29" cy="20" r="5" />
        <circle cx="14" cy="14" r="5" />
        <circle cx="26" cy="26" r="5" />
        <circle cx="14" cy="26" r="5" />
        <circle cx="26" cy="14" r="5" />
      </g>
      <circle cx="20" cy="20" r="6" fill="#FFCA28" />
    </svg>
  )
};
