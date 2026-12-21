// Danh sách 20 ngôn ngữ (AC-9). `enabled: true` = đã có bản dịch giao diện và nội dung, được build ra trang.
// Đợt 1 (16 ngôn ngữ của các quốc gia trong yêu cầu) và đợt 2 bật dần khi chạy quy trình dịch (T20–T22).
/** @type {{code:string, hreflang:string, name:string, dir:'ltr'|'rtl', wave:1|2, enabled:boolean}[]} */
export const LOCALES = [
  { code: 'en', hreflang: 'en', name: 'English', dir: 'ltr', wave: 1, enabled: true },
  { code: 'vi', hreflang: 'vi', name: 'Tiếng Việt', dir: 'ltr', wave: 1, enabled: true },
  { code: 'zh-hans', hreflang: 'zh-Hans', name: '简体中文', dir: 'ltr', wave: 1, enabled: false },
  { code: 'zh-hant', hreflang: 'zh-Hant', name: '繁體中文', dir: 'ltr', wave: 1, enabled: false },
  { code: 'ja', hreflang: 'ja', name: '日本語', dir: 'ltr', wave: 1, enabled: false },
  { code: 'ko', hreflang: 'ko', name: '한국어', dir: 'ltr', wave: 1, enabled: false },
  { code: 'hi', hreflang: 'hi', name: 'हिन्दी', dir: 'ltr', wave: 1, enabled: false },
  { code: 'ru', hreflang: 'ru', name: 'Русский', dir: 'ltr', wave: 1, enabled: false },
  { code: 'pl', hreflang: 'pl', name: 'Polski', dir: 'ltr', wave: 1, enabled: false },
  { code: 'de', hreflang: 'de', name: 'Deutsch', dir: 'ltr', wave: 1, enabled: false },
  { code: 'fr', hreflang: 'fr', name: 'Français', dir: 'ltr', wave: 1, enabled: false },
  { code: 'pt-br', hreflang: 'pt-BR', name: 'Português (Brasil)', dir: 'ltr', wave: 1, enabled: false },
  { code: 'es', hreflang: 'es', name: 'Español', dir: 'ltr', wave: 2, enabled: false },
  { code: 'it', hreflang: 'it', name: 'Italiano', dir: 'ltr', wave: 2, enabled: false },
  { code: 'nl', hreflang: 'nl', name: 'Nederlands', dir: 'ltr', wave: 2, enabled: false },
  { code: 'tr', hreflang: 'tr', name: 'Türkçe', dir: 'ltr', wave: 2, enabled: false },
  { code: 'ar', hreflang: 'ar', name: 'العربية', dir: 'rtl', wave: 2, enabled: false },
  { code: 'id', hreflang: 'id', name: 'Bahasa Indonesia', dir: 'ltr', wave: 2, enabled: false },
  { code: 'th', hreflang: 'th', name: 'ไทย', dir: 'ltr', wave: 2, enabled: false },
  { code: 'ms', hreflang: 'ms', name: 'Bahasa Melayu', dir: 'ltr', wave: 2, enabled: false },
];
export const ENABLED_LOCALES = LOCALES.filter((l) => l.enabled);
export const DEFAULT_LOCALE = 'en';
