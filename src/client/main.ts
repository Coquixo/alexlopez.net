import portrait from '../data/portrait.json';
import { dashes, scan } from './dashes';
import { shapes } from './shapes';

dashes(document.querySelector<HTMLCanvasElement>('#portrait')!, portrait.segments, portrait);

/* Experience: choosing a company swaps the explanation and redraws the picture. */
const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role=tab]')];
const drawings = tabs.map((tab) => scan(shapes[tab.dataset.shape!]));
const morph = dashes(
  document.querySelector<HTMLCanvasElement>('#drawing')!,
  drawings[0],
  { capacity: Math.max(...drawings.map((drawing) => drawing.length / 4)) },
);
const select = (index: number, focus = false) => {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')!)!.toggleAttribute('data-off', i !== index);
  });
  morph(drawings[index]);
  if (focus) tabs[index].focus();
};
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(i));
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    select((i + step + tabs.length) % tabs.length, true);
  });
});
select(0);

/* Language menu: the choice lasts for this browser session. */
const menu = document.querySelector<HTMLDetailsElement>('.languages')!;
menu.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-lang]');
  if (!link) return;
  try { sessionStorage.setItem('lang', link.dataset.lang!); } catch {}
});
document.addEventListener('click', (event) => { if (!menu.contains(event.target as Node)) menu.open = false; });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary')!.focus();
});
