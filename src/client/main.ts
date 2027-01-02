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

/* On small screens the sections sit behind a button. */
const opener = document.querySelector<HTMLButtonElement>('.menu')!;
const unfold = (open: boolean) => opener.setAttribute('aria-expanded', String(open));
const unfolded = () => opener.getAttribute('aria-expanded') === 'true';
opener.addEventListener('click', () => unfold(!unfolded()));
// Any click elsewhere closes it, and so does choosing a section.
document.addEventListener('click', (event) => { if (event.target !== opener) unfold(false); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !unfolded()) return;
  unfold(false);
  opener.focus();
});

/* Copy the address, for visitors without a mail app. It stays visible below if copying is refused. */
const copy = document.querySelector<HTMLButtonElement>('.copy')!;
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.copy!); } catch { return; }
  copy.classList.add('copied');
  setTimeout(() => copy.classList.remove('copied'), 2000);
});

/*
 * Language menu. Every language is its own page, but changing it here only swaps the words, so the
 * portrait, the chosen company and the scroll position stay. The choice lasts for this browser session.
 */
const menu = document.querySelector<HTMLDetailsElement>('.languages')!;
const choices = [...menu.querySelectorAll<HTMLAnchorElement>('a[data-lang]')];
const pages = new Map<string, Promise<Document>>();
const load = ({ href }: HTMLAnchorElement) => {
  let page = pages.get(href);
  if (!page) {
    page = fetch(href).then(async (reply) => {
      if (!reply.ok) throw new Error(String(reply.status));
      return new DOMParser().parseFromString(await reply.text(), 'text/html');
    });
    page.catch(() => pages.delete(href));
    pages.set(href, page);
  }
  return page;
};

const words = 'title, meta[name=description], meta[property^="og:"], link[rel=canonical], .skip, :is(header, main, footer), :is(header, main, footer) *';
const attributes = ['aria-label', 'aria-current', 'alt', 'content', 'href', 'lang'];
/** Copies the words of another language's page into this one. Returns false when the two do not match. */
const translate = (next: Document) => {
  const from = [...next.querySelectorAll(words)];
  const to = [...document.querySelectorAll(words)];
  if (from.length !== to.length || to.some((item, i) => item.tagName !== from[i].tagName || item.childNodes.length !== from[i].childNodes.length)) return false;
  to.forEach((item, i) => {
    for (const name of attributes) {
      const value = from[i].getAttribute(name);
      if (value === null) item.removeAttribute(name);
      else if (value !== item.getAttribute(name)) item.setAttribute(name, value);
    }
    item.childNodes.forEach((node, k) => { if (node instanceof Text) node.data = from[i].childNodes[k].textContent!; });
  });
  document.documentElement.lang = next.documentElement.lang;
  document.documentElement.dir = next.documentElement.dir;
  return true;
};

let wanted = '';
const change = async (link: HTMLAnchorElement, push: boolean) => {
  const { href } = link;
  wanted = href;
  try { sessionStorage.setItem('lang', link.dataset.lang!); } catch {}
  const next = await load(link).catch(() => null);
  if (wanted !== href) return;
  // Without that page at hand, or if it has another structure, open it the ordinary way.
  if (!next || !translate(next)) { push ? location.assign(href) : location.reload(); return; }
  if (push && location.href !== href) history.pushState(null, '', href);
};
menu.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-lang]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  menu.open = false;
  menu.querySelector('summary')!.focus();
  change(link, true);
});
addEventListener('popstate', () => {
  const link = choices.find((item) => item.pathname === location.pathname);
  if (link && link.lang !== document.documentElement.lang) change(link, false);
});
// The other languages are a few kilobytes each: fetch them once this page is ready.
const prepare = () => choices.forEach((link) => load(link).catch(() => {}));
if (document.readyState === 'complete') prepare();
else addEventListener('load', prepare);
// Arabic has its own fonts, so they wait until the menu opens.
menu.addEventListener('toggle', () => {
  if (menu.open) for (const weight of [400, 500, 600]) document.fonts.load(`${weight} 19px 'IBM Plex Sans Arabic'`, 'ع').catch(() => {});
});
document.addEventListener('click', (event) => { if (!menu.contains(event.target as Node)) menu.open = false; });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary')!.focus();
});
