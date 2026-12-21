const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Đường dẫn có tiền tố base (/gym) và ngôn ngữ, luôn kết thúc bằng "/". */
export function href(lang: string | null, path = ''): string {
  const p = [lang, path.replace(/^\/|\/$/g, '')].filter(Boolean).join('/');
  return `${BASE}/${p ? p + '/' : ''}`;
}
export function asset(path: string): string { return `${BASE}/${path.replace(/^\//, '')}`; }
/** Đổi ngôn ngữ của một pathname hiện tại. */
export function swapLang(pathname: string, to: string): string {
  const rest = pathname.slice(BASE.length).split('/').filter(Boolean);
  rest[0] = to;
  return `${BASE}/${rest.join('/')}/`;
}
