// Converts selected screenshots from ../images into compressed WebP in public/shots
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const SRC = path.resolve('../images');
const OUT = path.resolve('public/shots');
fs.mkdirSync(OUT, { recursive: true });

const map = {
  'nkcpl-1': 'nkpcl/02-home-hero.png',
  'nkcpl-2': 'nkpcl/06-emi-calculator.png',
  'triptrix-1': 'triptrixvoyages/01-home-hero.png',
  'triptrix-2': 'triptrixvoyages/03-packages-listing.png',
  'astro-1': 'vastu/01-home-hero.png',
  'astro-2': 'vastu/02-astrologer-profile.png',
  'bettlebyte-1': 'bettlebyte/01-home.png',
  'bettlebyte-2': 'bettlebyte/02-website-calculator.png',
  'raviband-1': 'ravi band/01-home-hero.png',
  'meluha-1': 'meluha/01-home.png',
  'yesican-1': 'yes_i_can/01-home.png',
  'panzer-1': 'panzer/01-home-hero.png',
  'dermis-1': 'dermis clinic/01-hero-appointment-modal.png',
  'huskberry-1': 'huskberry/01-home1-banner.png',
  'kf-1': 'knowledge_fountain/01-home.png',
};

// From the BettleByte website's own case-study assets
const BB = path.resolve('../bettlebyte_full/bettlebyte_live/assets/projects');
const bb = {
  'medizii-web': ['ambanax/website/web1.png', 1400],
  'medizii-app-1': ['ambanax/app/app3.jpeg', 520],
  'medizii-app-2': ['ambanax/app/app7.jpeg', 520],
  'drivelabs-web': ['drive_labs/website/home (1).png', 1400],
  'drivelabs-app-1': ['drive_labs/app/app11.jpeg', 520],
  'drivelabs-app-2': ['drive_labs/app/app12.jpeg', 520],
  'goldish-1': ['goldish/website/home (1).png', 1400],
};

// Captured from the live Vayparindia site (desktop 1440px)
const VP = path.resolve('source-shots/vayparindia');
const vp = {
  'vayparindia-web': ['web-home.png', 1400],
  'vayparindia-web-2': ['web-search.png', 1400],
  'vayparindia-hsn': ['web-hsn.png', 1400],
};

// Captured from the live simplylawgic.com (desktop 1440px, mobile 390px @2x)
const SL = path.resolve('source-shots/simplylawgic');
const sl = {
  'simplylawgic-web': ['web-home.png', 1400],
  'simplylawgic-web-2': ['web-tests.png', 1400],
  'simplylawgic-app-1': ['app-home.png', 520],
  'simplylawgic-app-2': ['app-tests.png', 520],
};

const jobs = [
  ...Object.entries(vp).map(([n, [rel, w]]) => [n, path.join(VP, rel), w]),
  ...Object.entries(sl).map(([n, [rel, w]]) => [n, path.join(SL, rel), w]),
  ...Object.entries(map).map(([n, rel]) => [n, path.join(SRC, rel), 1400]),
  ...Object.entries(bb).map(([n, [rel, w]]) => [n, path.join(BB, rel), w]),
];
for (const [name, file, width] of jobs) {
  const out = path.join(OUT, `${name}.webp`);
  await sharp(file).resize({ width }).webp({ quality: 74 }).toFile(out);
  console.log(name, Math.round(fs.statSync(out).size / 1024) + 'KB');
}
