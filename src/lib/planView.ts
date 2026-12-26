// Vẽ lịch tuần tự tạo trên trình duyệt: dùng chung cho trang tạo lịch và trang xem lịch được chia sẻ.
import { WARMUP, type Plan, type PlanExercise } from './planner';
import { dayName, sessionHtml, type ExView } from './session';
import type { T } from './strings';

export type PlanExerciseView = PlanExercise & ExView;
export function drawPlan(t: T, lang: string, plan: Plan, byId: Map<string, PlanExerciseView>, counterUrl: string, week: HTMLElement, list: HTMLElement) {
  week.replaceChildren(...plan.week.map((s, i) => {
    const d = document.createElement('div'), b = document.createElement('b');
    d.className = s ? 'wd on' : 'wd'; b.textContent = dayName(lang, i, 'short'); d.append(b, s ? t(`pg.focus.${s.focus}`) : t('pg.off'));
    return d;
  }));
  list.innerHTML = plan.week.map((s, i) => (s ? sessionHtml(t, {
    index: i, title: `${dayName(lang, i)} · ${t(`pg.focus.${s.focus}`)}`,
    meta: [t('pg.min', { n: s.minutes }), t('pg.warmup', { n: WARMUP }), t('pg.rest', { n: plan.rest }), ...(s.rounds > 1 ? [t('pg.rounds', { n: s.rounds })] : [])],
    items: s.items.map((x) => ({ ex: byId.get(x.id)!, sets: x.sets, stretch: x.stretch })),
  }, counterUrl) : '')).join('');
}
