// Script dùng chung trên mọi trang: đổi theme, đổi ngôn ngữ, đổi hình nam/nữ, đổi mẫu 3D.
const d = document.documentElement;
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((b) => {
  b.addEventListener('click', () => {
    const next = d.dataset.theme === 'dark' ? 'light' : 'dark';
    d.dataset.theme = next;
    try { localStorage.setItem('gymA4.theme', next); } catch {}
  });
});
document.querySelectorAll<HTMLSelectElement>('[data-lang-picker]').forEach((s) => {
  s.addEventListener('change', () => {
    try { localStorage.setItem('gymA4.lang', s.value); } catch {}
    const opt = s.selectedOptions[0];
    if (opt?.dataset.href) location.href = opt.dataset.href;
  });
});
function setSex(sex: string) {
  d.dataset.sex = sex;
  try { localStorage.setItem('gymA4.sex', sex); } catch {}
  document.querySelectorAll<HTMLButtonElement>('[data-sex-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sexBtn === sex)));
}
document.querySelectorAll<HTMLButtonElement>('[data-sex-btn]').forEach((b) => b.addEventListener('click', () => setSex(b.dataset.sexBtn!)));
setSex(d.dataset.sex || 'm');
function setModel(model: string) {
  d.dataset.model = model;
  document.querySelectorAll<HTMLButtonElement>('[data-model-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modelBtn === model)));
}
document.querySelectorAll<HTMLButtonElement>('[data-model-btn]').forEach((b) => b.addEventListener('click', () => {
  setModel(b.dataset.modelBtn!);
  try { localStorage.setItem('gymA4.model', b.dataset.modelBtn!); } catch {}
}));
setModel(d.dataset.model || 'classic');
import './pwa';
