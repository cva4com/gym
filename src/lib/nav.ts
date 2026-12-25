import type { UIKey } from '../i18n/ui';
/** Mục menu. `ready: false` = thuộc giai đoạn sau, hiện trang "Sắp có". */
export const NAV: { key: UIKey; path: string; section: string; ready: boolean }[] = [
  { key: 'nav.exercises', path: 'exercises', section: 'exercises', ready: true },
  { key: 'nav.programs', path: 'programs', section: 'programs', ready: true },
  { key: 'nav.trends', path: 'trends', section: 'trends', ready: true },
  { key: 'nav.blog', path: 'blog', section: 'blog', ready: true },
  { key: 'nav.nutrition', path: 'nutrition', section: 'nutrition', ready: true },
  { key: 'nav.tools', path: 'tools', section: 'tools', ready: true },
  { key: 'nav.shop', path: 'shop', section: 'shop', ready: true },
];
export const SOON_SECTIONS = NAV.filter((n) => !n.ready).map((n) => n.path);
