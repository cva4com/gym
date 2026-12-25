/** Nhóm nút lọc chọn một: đổi aria-pressed rồi báo giá trị `data-f` vừa chọn. */
export function onPick(group: HTMLElement, change: (value: string) => void) {
  const buttons = [...group.querySelectorAll<HTMLButtonElement>('[data-f]')];
  const pick = (b: HTMLButtonElement) => { buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); change(b.dataset.f!); };
  buttons.forEach((b) => b.addEventListener('click', () => pick(b)));
  return { reset: () => pick(buttons[0]) };
}
/** Chữ thường, bỏ dấu, để tìm "dau lung" cũng ra "đau lưng". */
export function plain(s: string) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
