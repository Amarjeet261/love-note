# birthday-note

A small birthday surprise for a best friend: an envelope, a hello page with music,
a photo album, reasons she's your best friend, a cake with candles to blow out, and a letter.

## Run it

```bash
npm install
npm run dev
```

Then open the address that Vite prints (usually http://localhost:5173).

## Make it yours

Open [`src/config.js`](src/config.js).

| What | How |
| --- | --- |
| Names | Change `friendName` and `yourName` at the top. |
| Photos | Put images in `public/photos/`, then set `src: '/photos/1.jpg'` for each photo. |
| Captions and letter | Edit the text in `album` and `letter`. |
| Song | Save your file as `public/song.mp3`, then set `url: '/song.mp3'`. |
| Candles | Set `cake.candles` to a number from 1 to 10. |

Anything you put in `public/` is visible to anyone who can open the site or the
repository. Check with your friend before publishing photos of them.

## Build for hosting

```bash
npm run build
```

Upload the `dist/` folder to a static host.
