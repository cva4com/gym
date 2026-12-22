// Đăng ký service worker và nút "Cài ứng dụng" (T19, AC-27).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const supported = import.meta.env.PROD && 'serviceWorker' in navigator;

function tell(message: object) {
  if (supported) navigator.serviceWorker.ready.then((reg) => reg.active?.postMessage(message)).catch(() => {});
}
/** Lưu các file lớn (model, WebAssembly) để đếm rep chạy được khi không có mạng. */
export function keepOffline(urls: string[]) {
  tell({ type: 'keep', urls: urls.map((u) => new URL(u, location.href).href) });
}

if (supported) {
  navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/` }).catch(() => {});
  tell({ type: 'visit', url: location.href });
}

const box = document.querySelector<HTMLElement>('[data-install]');
let installEvent: (Event & { prompt(): Promise<unknown> }) | null = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e as typeof installEvent;
  if (box) box.hidden = false;
});
box?.querySelector('button')?.addEventListener('click', async () => {
  await installEvent?.prompt();
  installEvent = null; box.hidden = true;
});
window.addEventListener('appinstalled', () => { if (box) box.hidden = true; });

// iOS không có sự kiện cài đặt, nên chỉ hiện hướng dẫn. iPadOS tự nhận là Mac có cảm ứng.
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const hint = document.querySelector<HTMLElement>('[data-install-ios]');
if (hint && ios && !matchMedia('(display-mode: standalone)').matches) hint.hidden = false;
