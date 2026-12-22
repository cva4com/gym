// Tạo dist/sw.js sau khi build: điền danh sách file và mã phiên bản vào src/pwa/sw.js (T19).
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENABLED_LOCALES, DEFAULT_LOCALE } from '../i18n/locales.mjs';

const HEAVY = ['mediapipe/', 'models/']; // vài chục MB: chỉ lưu khi người dùng mở đếm rep

function hash(dir, files) {
  const h = createHash('sha256');
  for (const f of files) h.update(f).update(readFileSync(join(dir, f)));
  return h.digest('hex').slice(0, 10);
}

/** @param {{base: string}} opts @returns {import('astro').AstroIntegration} */
export function pwa({ base }) {
  return {
    name: 'gym-a4-pwa',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const files = readdirSync(out, { recursive: true, withFileTypes: true })
          .filter((e) => e.isFile()).map((e) => relative(out, join(e.parentPath, e.name)).split(sep).join('/')).sort();
        const heavy = files.filter((f) => HEAVY.some((p) => f.startsWith(p)));
        const light = files.filter((f) => !heavy.includes(f));
        const template = readFileSync(new URL('./sw.js', import.meta.url), 'utf8');
        const config = {
          base: `${base.replace(/\/$/, '')}/`,
          version: createHash('sha256').update(hash(out, light)).update(template).digest('hex').slice(0, 10),
          heavyVersion: hash(out, heavy),
          heavy: HEAVY,
          langs: ENABLED_LOCALES.map((l) => l.code),
          defaultLang: DEFAULT_LOCALE,
          precache: ['', ...light.filter((f) => /^(_astro|icons)\//.test(f) || f === 'favicon.svg' || f === 'manifest.webmanifest')],
        };
        writeFileSync(join(out, 'sw.js'), template.replace('self.__CONFIG__', () => JSON.stringify(config)));
        logger.info(`sw.js ${config.version}, ${config.precache.length} file lưu sẵn`);
      },
    },
  };
}
