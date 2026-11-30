// Everything your friend reads is in this file.
// Start by changing the name below.
import { SVGAssets } from './components/SVGAssets';

const friendName = 'Bestie';

export const NOTE = {
  friendName,

  song: {
    title: 'Happy Birthday',
    subtitle: 'your birthday tune',
    // To use your own song, save it as public/song.mp3 and write '/song.mp3' here.
    url: '/audio/happy-birthday-sonh.mpeg',
  },

  envelope: {
    title: `${friendName}, you’ve got mail`,
    subtitle: "it's your birthday, so go on, open it",
    hint: 'Tap the envelope to open your surprise',
  },

  hello: {
    title: `Happy birthday, ${friendName}!`,
    subtitle: 'from an unexpected exam centre meeting to my favourite person',
    message: [
      'Who knew that one random meeting at an exam centre would turn into such a beautiful friendship?',
      'We met just once, but somehow, through endless texts, late-night calls, video calls and all our silly conversations, you became someone really special to me.',
      'We may not have made a thousand memories together in person, but every little conversation with you has become a memory worth keeping.',
    ],
    stickers: ['texts', 'calls', 'video calls'],
    button: 'See our memories',
  },

  album: {
    title: 'Us, in a few frames',
    subtitle: "proof that we've had way too much fun",
    photos: [
      {
        src: '/our-first-meet.webp',
        alt: 'Our first meet',
        caption: 'Our first meet, the start of so many good memories.',
      },
      {
        src: '/chat.webp',
        alt: 'Our chats',
        caption: 'A quick hello always turned into a long chat.',
      },
      {
        src: '/voice-call.webp',
        alt: 'Our voice calls',
        caption: 'Hearing your voice always made my day better.',
      },
      {
        src: '/vedio-call.webp',
        alt: 'Our video calls',
        caption: 'Even through a screen, it felt like you were right here.',
      },
    ],
    button: "Why you're my best friend",
  },

  reasons: {
    title: "Why you're my best friend",
    subtitle: "tap your favourite and it'll come with your letter",
    list: [
      { text: "you're my safe place to be weird", icon: SVGAssets.FlowerPink },
      { text: 'your laugh sets mine off', icon: SVGAssets.FlowerCherry },
      { text: 'you tell me the truth, kindly', icon: SVGAssets.FlowerTulip },
      { text: "you cheer for me like it's your job", icon: SVGAssets.FlowerPurple },
      { text: 'you remember the little things', icon: SVGAssets.FlowerOrange },
      { text: 'even doing nothing is fun with you', icon: SVGAssets.FlowerDaisy },
    ],
    button: 'Bring out the cake',
  },

  cake: {
    candles: 5, // any number from 1 to 10
    title: `Make a wish, ${friendName}`,
    subtitle: 'then tap each flame to blow it out',
    doneTitle: 'Wish locked in!',
    doneSubtitle: "don't tell me, or it won't come true",
    button: 'Read your letter',
  },

  letter: {
    greeting: `Dear ${friendName}, 💜`,
    body: [
      'Happy Birthday to the girl who unexpectedly became such a special part of my life! 🎂',
      "It's funny how we met at an exam centre, completely unaware that one random meeting would turn into such a beautiful friendship.",
      "We may have met only once, but all those texts, voice calls, video calls, random jokes and endless conversations somehow made it feel like we've known each other forever.",
      'You became someone I could laugh with, share little things with, and talk to without even realising how quickly time passed.',
      "I know we don't have hundreds of pictures together or countless memories of hanging out, but the memories we've made through a screen are just as special to me.",
      'On your birthday, I wish you all the happiness, success, love and beautiful moments you deserve. Keep smiling, keep being your amazing self, and never forget how special you are.',
      "And hopefully, someday we'll meet again — not at an exam centre this time, but just to make some beautiful memories together. 🥹💕",
    ],
    signOff: 'With lots of love,',
    signature: 'Your unexpected best friend 💗',
    postscript: 'One random meeting, countless conversations, one special friendship. ♡',
    footer: 'best friends, no refunds',
  },
};
