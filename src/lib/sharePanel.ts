// Khung chia sẻ (components/SharePanel.astro): mở, chép link, gửi qua ứng dụng khác nếu trình duyệt hỗ trợ.
import type { T } from './strings';

/** Mỗi trang có một khung. `toggle` mở khung ngay sau `place` (nếu có); bấm lại cùng nút thì đóng. */
export function sharePanel(t: T) {
  const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
  const box = $('shareBox'), field = $<HTMLInputElement>('shareUrl'), copy = $('shareCopy'), send = $('shareSend');
  let opener: HTMLElement | null = null;
  function close() { box.hidden = true; opener?.setAttribute('aria-expanded', 'false'); opener = null; }
  copy.addEventListener('click', async () => {
    // Trình duyệt chặn clipboard: chọn sẵn link để người dùng tự chép.
    try { await navigator.clipboard.writeText(field.value); } catch { field.select(); return; }
    copy.textContent = `✓ ${t('pg.shareCopied')}`; setTimeout(() => { copy.textContent = t('pg.shareCopy'); }, 2000);
  });
  send.hidden = !navigator.share;
  // Người dùng đóng hộp chia sẻ thì trình duyệt báo lỗi, không cần xử lý.
  send.addEventListener('click', () => { navigator.share({ title: t('pg.shareText'), url: field.value }).catch(() => {}); });
  return {
    close,
    toggle(button: HTMLElement, url: string, place?: HTMLElement) {
      const same = opener === button;
      close();
      if (same) return;
      place?.after(box);
      opener = button; field.value = url; box.hidden = false; button.setAttribute('aria-expanded', 'true'); copy.focus();
    },
  };
}
