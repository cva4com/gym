// Gắn tiến độ vào các thẻ buổi tập: bắt đầu, đánh dấu từng bài, hoàn thành, bỏ đánh dấu (T10).
import type { T } from './strings';
import { beginSession, doneSet, finishSession, nextSession, toggleItem, undoSession, type Active } from './active';

/** `current` = null khi người dùng chưa theo lịch này: các thẻ chỉ để xem. Gọi lại sau mỗi lần vẽ lại thẻ. */
export function bindSessions(root: HTMLElement, t: T, current: Active | null, onChange: (a: Active) => void) {
  let active = current; // cập nhật khi đánh dấu từng bài
  const cards = [...root.querySelectorAll<HTMLElement>('[data-session]')];
  const all = cards.map((c) => Number(c.dataset.session));
  const done = active ? doneSet(active) : new Set<number>();
  const next = active ? nextSession(active, all) : null;
  const button = (cls: string, text: string, click: () => void) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = text; b.addEventListener('click', click);
    return b;
  };
  for (const card of cards) {
    const i = Number(card.dataset.session), running = !!active && active.now?.i === i && !done.has(i);
    const state = card.querySelector<HTMLElement>('.state')!, finish = card.querySelector<HTMLElement>('.finish')!;
    card.classList.toggle('next', running || (i === next && !active?.now));
    state.replaceChildren();
    if (active && done.has(i)) {
      const b = button('tag acc undo', `✓ ${t('pg.done')}`, () => onChange(undoSession(active!, i)));
      b.title = t('pg.undo'); b.setAttribute('aria-label', `${t('pg.done')}. ${t('pg.undo')}`);
      state.append(b);
    } else if (active && i === next && !running) state.append(button('btn primary go', `▶ ${t('pg.start')}`, () => onChange(beginSession(active!, i))));
    else if (running) { const s = document.createElement('span'); s.className = 'tag brand'; s.textContent = t('pg.running'); state.append(s); }
    card.querySelectorAll<HTMLInputElement>('.tick').forEach((box) => {
      box.hidden = !running; box.checked = running && active!.now!.checked.includes(box.value);
      box.onchange = () => { active = toggleItem(active!, box.value, box.checked); };
    });
    finish.hidden = !running;
    finish.querySelector('button')!.onclick = () => { onChange(finishSession(active!, i)); };
  }
}
