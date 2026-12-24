// Thẻ một buổi tập: dùng chung cho trang chi tiết chương trình (vẽ lúc build) và trang tạo lịch (vẽ trên trình duyệt).
import type { T } from './strings';

export interface ExView { id: string; title: string; easier?: string; camera: boolean; url: string; thumb: { m: string; f: string } }
export interface SessionView { index: number; title: string; meta: string[]; items: { ex: ExView; sets: string; stretch: boolean }[] }

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Tên thứ theo ngôn ngữ, 0 = thứ Hai. */
export function dayName(lang: string, day: number, weekday: 'long' | 'short' = 'long'): string {
  const s = new Intl.DateTimeFormat(lang, { weekday, timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 1 + day)));
  return s.charAt(0).toUpperCase() + s.slice(1);
}
/** "3 × 20 s each side" → "3 × 20 giây mỗi bên"; "3 × 8 each leg" → "3 × 8 mỗi chân"; "8 × 1 min" → "8 × 1 phút". */
export function setsText(t: T, sets: string): string {
  return sets.replace(/ s(?= |$)/, ` ${t('pg.sec')}`).replace(/ min$/, ` ${t('pg.minute')}`).replace('each leg', t('pg.eachLeg')).replace('each side', t('pg.eachSide'));
}
export function sessionHtml(t: T, s: SessionView, counterUrl: string): string {
  const img = (src: string) => `<img src="${esc(src)}" alt="" width="20" height="54" loading="lazy">`;
  const rows = s.items.map(({ ex, sets, stretch }) => `<li class="exrow"><input type="checkbox" class="tick" value="${esc(ex.id)}" aria-label="${esc(`${t('pg.doneEx')}: ${ex.title}`)}" hidden>` +
    `<span class="th" aria-hidden="true"><span class="sex-m">${img(ex.thumb.m)}</span><span class="sex-f">${img(ex.thumb.f)}</span></span>` +
    `<div class="m"><a href="${esc(ex.url)}"><b>${esc(ex.title)}</b></a><span class="muted small">${esc(setsText(t, sets))}</span>` +
    `${stretch && ex.easier ? `<div class="easy">${esc(`${t('ex.easier')}: ${ex.easier}`)}</div>` : ''}</div>` +
    `${ex.camera ? `<a class="camb" href="${esc(`${counterUrl}?ex=${ex.id}`)}" aria-label="${esc(`${t('ex.cameraTitle')}: ${ex.title}`)}">📷 ${esc(t('pg.count'))}</a>` : ''}</li>`).join('');
  return `<section class="card day" id="s${s.index}" data-session="${s.index}"><div class="dayhead"><h3>${esc(s.title)}</h3><span class="state"></span></div>` +
    `<div class="kv">${s.meta.map((m) => `<span>${esc(m)}</span>`).join('')}</div><ul class="rows">${rows}</ul><div class="finish" hidden><button class="btn primary" type="button">${esc(t('pg.finish'))}</button></div></section>`;
}
