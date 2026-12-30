// Draws the source images that @capacitor/assets turns into every app icon and splash size (assets/*.png).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const BG = '#0e1215', TILE = '#121a20', TEAL = '#5fd1c2', GOLD = '#d1a75e', LINE = '#323c46';
// The Fretlog mark: a teal V (a string bending) over a fretboard line with three gold fret dots.
const mark = `
  <path d="M7.5 8.5 16 24.5 24.5 8.5" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M5 27h22" stroke="${LINE}" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="8" cy="27" r="1.6" fill="${GOLD}"/><circle cx="16" cy="27" r="1.6" fill="${GOLD}"/><circle cx="24" cy="27" r="1.6" fill="${GOLD}"/>`;
const glow = `<defs><radialGradient id="g" cx="75%" cy="10%" r="90%"><stop offset="0" stop-color="${TEAL}" stop-opacity=".22"/><stop offset=".6" stop-color="${TEAL}" stop-opacity="0"/></radialGradient></defs>`;

// pad: how much empty room surrounds the 32-unit mark (bigger = smaller mark).
const svg = (size, { background, pad, glowOn }) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-pad} ${-pad} ${32 + 2 * pad} ${32 + 2 * pad}">
    ${glowOn ? glow : ''}
    ${background ? `<rect x="${-pad}" y="${-pad}" width="${32 + 2 * pad}" height="${32 + 2 * pad}" fill="${background}"/>` : ''}
    ${glowOn ? `<rect x="${-pad}" y="${-pad}" width="${32 + 2 * pad}" height="${32 + 2 * pad}" fill="url(#g)"/>` : ''}
    ${mark}
  </svg>`);

mkdirSync('assets', { recursive: true });
const jobs = [
  // iOS and legacy Android icon: opaque, full bleed (the stores reject transparency).
  ['assets/icon-only.png', svg(1024, { background: TILE, pad: 9, glowOn: true })],
  // Android adaptive icon: the mark stays inside the central safe zone, the background is a separate layer.
  ['assets/icon-foreground.png', svg(1024, { pad: 20 })],
  ['assets/icon-background.png', svg(1024, { background: TILE, pad: 20, glowOn: true })],
  // Splash: small mark on the app background, light and dark the same (the app is dark only).
  ['assets/splash.png', svg(2732, { background: BG, pad: 70 })],
  ['assets/splash-dark.png', svg(2732, { background: BG, pad: 70 })]
];
for (const [file, image] of jobs) await sharp(image).png().toFile(file);
console.log('assets/*.png ready');
