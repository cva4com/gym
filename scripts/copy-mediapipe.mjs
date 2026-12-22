// Chép file WebAssembly của MediaPipe từ node_modules vào public/ để tự host (chạy offline, chạy ở nơi chặn CDN).
// Chạy tự động trước `npm run dev` và `npm run build`. Thư mục đích nằm trong .gitignore.
import { cpSync, mkdirSync, readdirSync } from 'node:fs';
const src = 'node_modules/@mediapipe/tasks-vision/wasm';
const dst = 'public/mediapipe/wasm';
mkdirSync(dst, { recursive: true });
for (const f of readdirSync(src)) if (f.startsWith('vision_')) cpSync(`${src}/${f}`, `${dst}/${f}`);
console.log('[mediapipe] wasm copied to', dst);
