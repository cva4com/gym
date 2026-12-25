// Service worker của Gym A4 (T19, AC-27). File này là mẫu: src/pwa/integration.mjs điền cấu hình lúc build.
// - Trang: mạng trước, mất mạng thì dùng bản đã lưu, chưa lưu thì hiện trang "ngoại tuyến".
// - CSS, JS, icon: bản đã lưu trước (tên file có mã băm hoặc đổi theo phiên bản cache).
// - Model và WebAssembly của đếm rep: lưu riêng, không tải lại khi chỉ có trang thay đổi.
// Không gọi skipWaiting: bản mới chờ đóng hết tab, để trang đang mở không bị mất file cũ.
const CFG = self.__CONFIG__;
const PREFIX = 'gym-a4-';
const APP = `${PREFIX}app-${CFG.version}`;
const HEAVY = `${PREFIX}heavy-${CFG.heavyVersion}`;
const CORE = ['', 'exercises/', 'programs/', 'programs/builder/', 'tools/', 'counter/', 'log/', 'trends/', 'blog/', 'nutrition/', 'more/', 'offline/'];
const TIMEOUT = 4000;
const MAX_REFRESH = 80;

const abs = (path) => new URL(CFG.base + path, self.location.origin).href;
/** Khóa cache của trang: bỏ query, luôn có "/" ở cuối. */
const pageKey = (url) => { const u = new URL(url); return u.origin + u.pathname.replace(/\/?$/, '/'); };
const inScope = (url) => { const u = new URL(url); return u.origin === self.location.origin && u.pathname.startsWith(CFG.base); };
const isHeavy = (url) => inScope(url) && CFG.heavy.some((p) => new URL(url).pathname.startsWith(CFG.base + p));
const isPage = (key) => key.endsWith('/');

async function savePage(cache, key) {
  const res = await fetch(key, { cache: 'no-cache' });
  if (res.ok && !res.redirected) await cache.put(key, res);
}
async function saveMissing(cache, keys) {
  await Promise.all(keys.map(async (k) => { if (!(await cache.match(k))) await savePage(cache, k).catch(() => {}); }));
}
async function oldAppCaches() {
  return (await caches.keys()).filter((n) => n.startsWith(`${PREFIX}app-`) && n !== APP);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP);
    await cache.addAll(CFG.precache.map((p) => new Request(abs(p), { cache: 'reload' })));
    // Trang đã xem ở bản cũ được tải lại, để khớp với CSS/JS mới.
    const seen = new Set();
    for (const name of await oldAppCaches()) for (const r of await (await caches.open(name)).keys()) if (isPage(r.url)) seen.add(r.url);
    await saveMissing(cache, [...seen].slice(-MAX_REFRESH));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP);
    for (const name of await oldAppCaches()) {
      // Trang mở trong lúc chờ kích hoạt đã là bản mới nhưng nằm ở cache cũ.
      const old = await caches.open(name);
      for (const r of await old.keys()) if (isPage(r.url) && !(await cache.match(r))) await cache.put(r, await old.match(r));
      await caches.delete(name);
    }
    for (const n of await caches.keys()) if (n.startsWith(`${PREFIX}heavy-`) && n !== HEAVY) await caches.delete(n);
    await self.clients.claim();
  })());
});

function langOf(url) {
  const code = new URL(url).pathname.slice(CFG.base.length).split('/')[0];
  return CFG.langs.includes(code) ? code : null;
}

self.addEventListener('message', (event) => {
  const { type, url, urls } = event.data ?? {};
  if (type === 'visit' && inScope(url)) {
    event.waitUntil((async () => {
      const lang = langOf(url);
      if (lang) await saveMissing(await caches.open(APP), [pageKey(url), ...CORE.map((p) => abs(`${lang}/${p}`))]);
    })());
  }
  if (type === 'keep' && Array.isArray(urls)) {
    event.waitUntil((async () => {
      const cache = await caches.open(HEAVY);
      for (const u of urls.filter(isHeavy)) if (!(await cache.match(u))) await cache.add(u).catch(() => {});
    })());
  }
});

async function cacheFirst(event, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(event.request);
  if (hit) return hit;
  const res = await fetch(event.request);
  if (res.status === 200) event.waitUntil(cache.put(event.request, res.clone()).catch(() => {}));
  return res;
}

async function page(event) {
  const cache = await caches.open(APP);
  const key = pageKey(event.request.url);
  const cached = await cache.match(key);
  const network = fetch(event.request).then((res) => {
    if (res.ok && !res.redirected) event.waitUntil(cache.put(key, res.clone()).catch(() => {}));
    return res;
  });
  network.catch(() => {});
  try {
    if (!cached) return await network;
    // Mạng quá chậm: dùng bản đã lưu, bản mới vẫn được lưu cho lần sau.
    event.waitUntil(network.catch(() => {}));
    return await Promise.race([network, new Promise((ok) => setTimeout(() => ok(cached), TIMEOUT))]);
  } catch {
    if (cached) return cached;
    const lang = langOf(event.request.url) ?? CFG.defaultLang;
    return (await cache.match(abs(`${lang}/offline/`))) ?? (await cache.match(abs(''))) ?? Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !inScope(request.url) || request.headers.has('range')) return;
  if (request.mode === 'navigate') event.respondWith(page(event));
  else if (isHeavy(request.url)) event.respondWith(cacheFirst(event, HEAVY));
  else if (!isPage(new URL(request.url).pathname)) event.respondWith(cacheFirst(event, APP));
});
