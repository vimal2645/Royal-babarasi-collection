import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'public', 'assets');
const OPT_DIR = path.join(ROOT, 'public', 'optimized');
const IMG_OUT = path.join(OPT_DIR, 'images');
const VID_OUT = path.join(OPT_DIR, 'videos');
const POSTER_OUT = path.join(OPT_DIR, 'posters');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'media-manifest.json');

for (const dir of [IMG_OUT, VID_OUT, POSTER_OUT]) {
  fs.mkdirSync(dir, { recursive: true });
}

// Map source filenames in /public/assets -> clean optimized filenames (deduplicated)
const IMAGE_JOBS = [
  { src: 'Mashroo booti.jpg', out: 'mashroo-booti.webp' },
  { src: 'Mashroo katan.jpg', out: 'mashroo-katan.webp' },
  { src: 'Mashroo meena.jpeg', out: 'mashroo-meena.webp' },
  { src: 'organza.jpg', out: 'organza.webp' },
  { src: 'pure silk.jpeg', out: 'pure-silk.webp' },
  { src: 'Semi silk Banarasi suit.jpg', out: 'semi-silk-banarasi-suit.webp' },
  { src: 'silk1.jpeg', out: 'yellow-floral-silk-1.webp' },
  { src: 'silk2.jpeg', out: 'yellow-floral-silk-2.webp' },
  { src: 'Tanchui.jpeg', out: 'tanchui.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.24.25 PM.jpeg', out: 'magenta-floral-brocade-1.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.26.24 PM.jpeg', out: 'magenta-floral-brocade-2.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.26.26 PM.jpeg', out: 'wine-gold-meenakari.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.26.36 PM (1).jpeg', out: 'pink-teal-contrast.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.24.29 PM.jpeg', out: 'rust-orange-paisley.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.26.31 PM.jpeg', out: 'olive-green-booti.webp' },
  { src: 'WhatsApp Image 2026-12-01 at 6.26.35 PM.jpeg', out: 'brown-pink-border.webp' },
];

const VIDEO_JOBS = [
  { src: 'WhatsApp Video 2026-12-01 at 6.19.28 PM.mp4', out: 'wine-gold-meenakari-variants.mp4', poster: 'wine-gold-meenakari-variants.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.19.29 PM.mp4', out: 'pure-silk.mp4', poster: 'pure-silk-video.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.19.30 PM.mp4', out: 'purple-green-jaal.mp4', poster: 'purple-green-jaal.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.19.31 PM.mp4', out: 'semi-silk-banarasi-suit.mp4', poster: 'semi-silk-banarasi-suit-video.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.24.19 PM.mp4', out: 'magenta-floral-brocade.mp4', poster: 'magenta-floral-brocade-video.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.24.20 PM.mp4', out: 'crimson-red-jaal.mp4', poster: 'crimson-red-jaal.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.26.33 PM.mp4', out: 'peacock-blue-booti.mp4', poster: 'peacock-blue-booti.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.26.34 PM (1).mp4', out: 'black-polka-booti.mp4', poster: 'black-polka-booti.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.26.34 PM.mp4', out: 'wine-gold-meenakari-detail.mp4', poster: 'wine-gold-meenakari-detail.webp' },
  { src: 'WhatsApp Video 2026-12-01 at 6.26.35 PM.mp4', out: 'pink-teal-contrast.mp4', poster: 'pink-teal-contrast-video.webp' },
];

function probeDimensions(filePath) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v', 'error',
      '-select_streams', 'v:0',
      '-show_entries', 'stream=width,height',
      '-of', 'csv=p=0',
      filePath,
    ],
    { encoding: 'utf8' }
  ).trim();
  const [w, h] = out.split(',').map(Number);
  return { width: w, height: h };
}

function makeBlurDataUrl(imagePath) {
  const tmpBlur = path.join(OPT_DIR, '_tmp_blur.webp');
  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-i', imagePath,
    '-vf', 'scale=16:-1',
    '-c:v', 'libwebp',
    '-quality', '40',
    tmpBlur,
  ]);
  const b64 = fs.readFileSync(tmpBlur).toString('base64');
  fs.unlinkSync(tmpBlur);
  return `data:image/webp;base64,${b64}`;
}

const manifest = {};
let totalOriginalImg = 0;
let totalOptImg = 0;

for (const job of IMAGE_JOBS) {
  const inPath = path.join(ASSETS_DIR, job.src);
  const outPath = path.join(IMG_OUT, job.out);
  totalOriginalImg += fs.statSync(inPath).size;

  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-i', inPath,
    '-vf', "scale='min(1200,iw)':'min(1200,ih)':force_original_aspect_ratio=decrease",
    '-c:v', 'libwebp',
    '-quality', '80',
    '-compression_level', '6',
    outPath,
  ]);

  const { width, height } = probeDimensions(outPath);
  const bytes = fs.statSync(outPath).size;
  totalOptImg += bytes;
  const publicPath = `/optimized/images/${job.out}`;
  manifest[publicPath] = {
    width,
    height,
    bytes,
    blurDataURL: makeBlurDataUrl(outPath),
  };
  console.log(`IMG ${job.out}: ${width}x${height}, ${(bytes / 1024).toFixed(1)} KB`);
}

let totalOriginalVid = 0;
let totalOptVid = 0;

for (const job of VIDEO_JOBS) {
  const inPath = path.join(ASSETS_DIR, job.src);
  const outVidPath = path.join(VID_OUT, job.out);
  const outPosterPath = path.join(POSTER_OUT, job.poster);
  totalOriginalVid += fs.statSync(inPath).size;

  // Compress video: 720p max, H.264, strip audio (-an), faststart
  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-i', inPath,
    '-an',
    '-vf', "scale='min(720,iw)':'min(1280,ih)':force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2",
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', '27',
    '-profile:v', 'main',
    '-level', '3.1',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    outVidPath,
  ]);

  // Poster frame at 0.8s in WebP
  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-ss', '00:00:00.8',
    '-i', inPath,
    '-vframes', '1',
    '-vf', "scale='min(900,iw)':'min(1200,ih)':force_original_aspect_ratio=decrease",
    '-c:v', 'libwebp',
    '-quality', '80',
    '-compression_level', '6',
    outPosterPath,
  ]);

  const vidDim = probeDimensions(outVidPath);
  const vidBytes = fs.statSync(outVidPath).size;
  totalOptVid += vidBytes;

  const posterDim = probeDimensions(outPosterPath);
  const posterBytes = fs.statSync(outPosterPath).size;

  manifest[`/optimized/videos/${job.out}`] = {
    width: vidDim.width,
    height: vidDim.height,
    bytes: vidBytes,
  };
  manifest[`/optimized/posters/${job.poster}`] = {
    width: posterDim.width,
    height: posterDim.height,
    bytes: posterBytes,
    blurDataURL: makeBlurDataUrl(outPosterPath),
  };
  console.log(
    `VID ${job.out}: ${vidDim.width}x${vidDim.height}, ${(vidBytes / 1024).toFixed(0)} KB (poster ${(posterBytes / 1024).toFixed(1)} KB)`
  );
}

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
console.log('---');
console.log(`Images: ${(totalOriginalImg / 1024).toFixed(0)} KB -> ${(totalOptImg / 1024).toFixed(0)} KB`);
console.log(`Videos: ${(totalOriginalVid / 1024 / 1024).toFixed(2)} MB -> ${(totalOptVid / 1024 / 1024).toFixed(2)} MB`);
console.log(`Manifest written to ${MANIFEST_PATH}`);
