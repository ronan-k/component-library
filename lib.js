import actions from './components/actions.js';
import inputs from './components/inputs.js';
import display from './components/display.js';
import feedback from './components/feedback.js';
import navigation from './components/navigation.js';
import motion from './components/motion.js';
import signature from './components/signature.js';

export const groups = [signature, actions, inputs, display, feedback, navigation, motion];
export const parts = groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.id, groupName: g.name })));
export const find = (id) => parts.find((p) => p.id === id);

export const styles = [
  ['plain', 'Plain', 'Soft grey, one blue, quick settle'],
  ['press', 'Press', 'Salmon paper, high-contrast serif, square'],
  ['tile', 'Tile', 'White tiles on night blue'],
  ['clash', 'Clash', 'Heavy italics, red on sky blue, snaps'],
  ['frost', 'Frost', 'Cool grey, tight type, slow start'],
  ['riso', 'Riso', 'Two inks, offset shadow, stepped motion'],
  ['graphite', 'Graphite', 'Dark, amber, linear'],
  ['pop', 'Pop', 'Warm yellow, thick outlines, overshoots'],
  ['gallery', 'Gallery', 'Pale green, light type, long fades'],
  ['mono', 'Mono', 'Paper, burnt orange, hard steps'],
].map(([id, name, note]) => ({ id, name, note }));

const BASE = `:host { display: block; } *, *::before, *::after { box-sizing: border-box; } button, input { -webkit-tap-highlight-color: transparent; } button:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; } @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 1ms !important; animation-delay: 0ms !important; transition-duration: 1ms !important; } }`;

/** <x-part name="button"> shows one component, isolated from the page. */
export class Part extends HTMLElement {
  static observedAttributes = ['name'];
  connectedCallback() { this.play(); }
  attributeChangedCallback() { if (this.isConnected) this.play(); }
  play() {
    const p = find(this.getAttribute('name'));
    if (!p) return;
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${BASE}\n${p.css}</style>${p.html}`;
    root.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
    p.init?.(root);
  }
}
customElements.define('x-part', Part);

/** Classes for the stage of a component. */
const BIG = ['button', 'button-status', 'button-hold', 'like', 'stepper', 'menu', 'toast', 'dialog'];
export const stage = (p) => `cell ${p.bare ? 'bare' : 'sheet-on'}${['toggle', 'button', 'avatars', 'pagination', 'rating', 'checkbox', 'dial', 'stack'].includes(p.id) ? '' : ' fill'}${['scrub-chart', 'sleep-pills', 'headline', 'marquee'].includes(p.id) ? '' : ' snug'}${BIG.includes(p.id) ? ' big' : ''}${['tilt-card', 'stack'].includes(p.id) ? ' bigger' : ''}`;

/* One declaration per line, two spaces per level. */
function prettyCss(s) {
  let out = '', depth = 0, paren = 0;
  const nl = () => { out = `${out.trimEnd()}\n${'  '.repeat(depth)}`; };
  for (const c of s.replace(/\s+/g, ' ').trim()) {
    if (c === '(') paren++; else if (c === ')') paren--;
    if (c === ' ' && /\n *$/.test(out)) continue;
    if (c === '}') { depth--; nl(); out += c; nl(); } else { out += c; if (c === '{') { depth++; nl(); } else if (c === ';' && !paren) nl(); }
  }
  return out.trim();
}
function prettyHtml(s) {
  const VOID = /^<(input|br|hr|path|rect|circle|line)\b/, line = [];
  let depth = 0;
  for (const t of s.replace(/>\s+</g, '><').match(/<[^>]+>|[^<]+/g)) {
    if (!t.trim()) continue;
    if (t.startsWith('</')) { depth--; const prev = line[line.length - 1]; if (prev.open === t.slice(2, -1) || (prev.leaf && prev.leaf === t.slice(2, -1))) { prev.text += t; prev.open = prev.leaf = ''; } else line.push({ text: '  '.repeat(depth) + t }); }
    else if (t.startsWith('<')) { line.push({ text: '  '.repeat(depth) + t, open: t.match(/^<([\w-]+)/)[1] }); if (VOID.test(t) || t.endsWith('/>')) line[line.length - 1].open = ''; else depth++; }
    else { const prev = line[line.length - 1]; if (prev.open) { prev.text += t.trim(); prev.leaf = prev.open; prev.open = ''; } else line.push({ text: '  '.repeat(depth) + t.trim() }); }
  }
  return line.map((l) => l.text).join('\n');
}

/* Ids and group names get a suffix, so two copies on one page stay independent. */
const own = (html, key) => html.replace(/ (id|name|popovertarget|aria-(?:labelledby|describedby|controls))="([^"]+)"/g, ` $1="$2-${key}"`);
export const newKey = () => Math.random().toString(36).slice(2, 6).padEnd(4, '0');

/** The same component as code to paste: every rule sits under one class, so nothing leaks. */
export function code(p, key = newKey()) {
  const cls = `c-${p.id}`;
  let css = p.css;
  const frames = [];
  for (;;) {
    const at = css.indexOf('@keyframes');
    if (at < 0) break;
    let i = css.indexOf('{', at), depth = 0;
    do { if (css[i] === '{') depth++; else if (css[i] === '}') depth--; i++; } while (depth);
    frames.push(css.slice(at, i));
    css = css.slice(0, at) + css.slice(i);
  }
  const names = frames.map((f) => f.match(/@keyframes ([\w-]+)/)[1]);
  const rename = (s) => names.reduce((t, n) => t.replace(new RegExp(`(animation: )${n}\\b`, 'g'), `$1${cls}-${n}`), s);
  css = rename(css).replace(/:host/g, '&');
  const all = [`.${cls} { &, & *, & *::before, & *::after { box-sizing: border-box; } ${css} }`, ...frames.map((f, i) => f.replace(names[i], `${cls}-${names[i]}`))];
  if (/animation:/.test(css)) all.push(`@media (prefers-reduced-motion: reduce) {\n  .${cls} * { animation-duration: 1ms !important; }\n}`);
  return {
    html: prettyHtml(`<div class="${cls}">${own(p.html, key)}</div>`),
    css: all.map(prettyCss).join('\n\n'),
    js: p.init ? `{\n  const init = ${p.init.toString()};\n\n  document.querySelectorAll('.${cls}').forEach(init);\n}` : '',
  };
}

/* The chosen style applies to the whole site and is remembered. */
export const current = () => document.documentElement.dataset.style;
export const stored = () => { try { return localStorage.getItem('style'); } catch { return null; } };
let chosen = '';
/** What the visitor picked: a style, or 'mix' when nothing was picked yet. */
export const worn = () => chosen || 'mix';
export function wear(id) {
  chosen = styles.some((s) => s.id === id) ? id : 'mix';
  document.documentElement.dataset.style = chosen === 'mix' ? 'plain' : chosen;
  try { localStorage.setItem('style', chosen); } catch { /* private mode */ }
  dispatchEvent(new Event('wear'));
}
/** Ten swatches, each one wearing its own style. With `mix`, a first one gives every tile the style it had. */
export function picker(el, mix) {
  const all = [...(mix ? [{ id: 'mix', name: 'Mixed' }] : []), ...styles];
  el.innerHTML = `<button aria-expanded="false" aria-label="Component style"></button><div>${all.map((s) => `<button data-wear="${s.id}"${s.id === 'mix' ? ' class="mix"' : ` data-style="${s.id}"`} aria-label="${s.name}" title="${s.name}"><i></i></button>`).join('')}</div>`;
  const open = el.firstElementChild;
  const tell = () => { const s = all.find((x) => x.id === worn()) || all.find((x) => x.id === current()); open.innerHTML = `<i${s.id === 'mix' ? '' : ` data-style="${s.id}"`}></i>${s.name}`; open.classList.toggle('mix', s.id === 'mix'); el.querySelectorAll('[data-wear]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.wear === s.id)); };
  addEventListener('wear', tell); tell();
  open.addEventListener('click', () => open.setAttribute('aria-expanded', open.getAttribute('aria-expanded') !== 'true'));
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-wear]'); if (b) { wear(b.dataset.wear); open.setAttribute('aria-expanded', 'false'); } });
}
/** Light or dark page around the components. The components keep their own style. */
export function theme(b) {
  const root = document.documentElement;
  const tell = () => b.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  b.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch { /* private mode */ } tell(); });
  tell();
}
