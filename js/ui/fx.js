// Efeitos de interface com custo baixo, instalados uma única vez.
// - Transição de tema com revelação circular a partir do ponto clicado (View Transitions, quando houver).
// - Hora 24 h para o indicador "Salvo".
// Com "reduzir movimento" ou "efeitos essenciais", a transição de tema fica desligada.

let lastPointer = null;

export function motionReduced() {
  const root = document.documentElement;
  return root.getAttribute('data-motion') === 'reduced' || !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}
function fxLite() { return document.documentElement.getAttribute('data-fx') === 'essenciais'; }

export function installFx() {
  document.addEventListener('pointerdown', (e) => { lastPointer = { x: e.clientX, y: e.clientY }; }, { passive: true, capture: true });
}

/** Aplica a troca de tema com revelação circular (quando suportado e permitido). */
export function themeTransition(apply) {
  if (!document.startViewTransition || motionReduced() || fxLite() || document.visibilityState !== 'visible') { apply(); return; }
  const root = document.documentElement;
  const p = lastPointer || { x: window.innerWidth - 80, y: 28 };
  root.style.setProperty('--vt-x', `${Math.round(p.x)}px`);
  root.style.setProperty('--vt-y', `${Math.round(p.y)}px`);
  try { document.startViewTransition(apply); } catch { apply(); }
}

const pad = (n) => String(n).padStart(2, '0');
export function clockText() { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
