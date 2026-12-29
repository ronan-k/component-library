export default { id: 'inputs', name: 'Inputs', items: [
  { id: 'text-field', name: 'Text field', note: 'Label always visible. The error says how to fix it, once you leave the field.',
    html: `<label class="f"><span>Email</span><input type="email" autocomplete="off" placeholder="name@example.com" aria-describedby="e"><small id="e" role="status">Only used to send your ticket</small></label>`,
    css: `.f { display: grid; gap: 7px; width: min(320px, 100%); font: 600 15px var(--font); color: var(--ink); }
input { width: 100%; box-sizing: border-box; height: 50px; padding: 0 14px; border: max(var(--bw), 1.5px) solid var(--line); border-radius: var(--r); background: var(--surface); color: var(--ink); font: 400 17px var(--font); }
input::placeholder { color: var(--muted); }
input:focus { outline: 3px solid var(--accent); outline-offset: 1px; }
.bad input { border-color: var(--alert); } small { min-height: 20px; font-size: 14px; font-weight: 500; color: var(--muted); } .bad small { color: var(--alert); }`,
    init: (root) => { const f = root.querySelector('.f'), i = root.querySelector('input'), s = root.querySelector('small'); const check = () => { const bad = i.value && !/^\S+@\S+\.\S+$/.test(i.value); f.classList.toggle('bad', !!bad); i.setAttribute('aria-invalid', !!bad); s.textContent = bad ? 'Add the part after the @, like example.com' : 'Only used to send your ticket'; }; i.addEventListener('blur', check); i.addEventListener('input', () => f.classList.contains('bad') && check()); } },

  { id: 'checkbox', name: 'Checkbox list', note: 'The tick draws itself and the line crosses the text.',
    html: `<div class="list"><label><input type="checkbox" checked><span>Collect references</span></label><label><input type="checkbox"><span>Sketch three directions</span></label><label><input type="checkbox"><span>Pick one and build it</span></label></div>`,
    css: `.list { display: grid; } label { display: flex; align-items: center; gap: 12px; min-height: 44px; font: 500 17px var(--font); color: var(--ink); cursor: pointer; }
input { appearance: none; flex: none; width: 26px; height: 26px; margin: 0; border: max(var(--bw), 1.5px) solid var(--ink); border-radius: min(var(--r), 7px); background: var(--surface); display: grid; place-items: center; cursor: pointer; }
input::after { content: ""; width: 12px; height: 6px; margin-top: -3px; border: solid var(--accent-ink); border-width: 0 0 3px 3px; transform: rotate(-45deg); clip-path: inset(0 100% 0 0); transition: clip-path var(--t) var(--ease); }
input:checked { background: var(--accent); border-color: var(--accent); } input:checked::after { clip-path: inset(0 -3px -3px -3px); }
input:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
span { background: linear-gradient(currentColor, currentColor) 0 55% / 0 2px no-repeat; transition: background-size calc(var(--t) * 1.5) var(--ease), color var(--t); }
input:checked + span { background-size: 100% 2px; color: var(--muted); }` },

  { id: 'code-field', name: 'Code field', note: 'One real input drawn as six cells: paste and autofill work.',
    html: `<label class="code"><span>Enter the 6-digit code</span><span class="cells"><input inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="42"><i></i><i></i><i></i><i></i><i></i><i></i></span></label>`,
    css: `.code { display: grid; gap: 10px; width: min(320px, 100%); font: 600 15px var(--font); color: var(--ink); } .cells { position: relative; display: grid; grid-template-columns: repeat(6, 1fr); gap: 7px; }
i { display: grid; place-items: center; height: 56px; border: max(var(--bw), 1.5px) solid var(--line); border-radius: var(--r); background: var(--surface); font: var(--display-weight) 26px var(--display); font-style: normal; }
i.on { transition: transform var(--t) var(--ease); border-color: var(--ink); } i.next { border-color: var(--accent); }
.cells:focus-within i.next { outline: 3px solid var(--accent); outline-offset: 1px; } .full i { background: var(--sunken); }
input { position: absolute; inset: 0; z-index: 1; width: 100%; border: 0; opacity: 0; font-size: 16px; cursor: text; }`,
    init: (root) => { const i = root.querySelector('input'), c = [...root.querySelectorAll('i')]; const draw = () => { i.value = i.value.replace(/\D/g, ''); c.forEach((x, n) => { x.textContent = i.value[n] || ''; x.className = i.value[n] ? 'on' : n === i.value.length ? 'next' : ''; }); root.querySelector('.cells').classList.toggle('full', i.value.length === 6); }; i.addEventListener('input', draw); draw(); } },

  { id: 'slider', name: 'Slider', note: 'A native range with its value riding above the thumb.',
    html: `<label class="s"><span>Volume</span><span class="w"><output>60</output><input type="range" value="60"></span></label>`,
    css: `.s { display: grid; gap: 34px; width: min(320px, 100%); font: 600 15px var(--font); color: var(--ink); } .w { position: relative; --v: 60; }
output { position: absolute; bottom: 30px; left: calc(13px + (100% - 26px) * var(--v) / 100); translate: -50%; min-width: 34px; padding: 4px 6px; border-radius: min(var(--r), 8px); background: var(--accent); color: var(--accent-ink); text-align: center; font-variant-numeric: tabular-nums; }
input { appearance: none; width: 100%; height: 26px; margin: 0; background: linear-gradient(var(--accent) 0 0) 0 / calc(13px + (100% - 26px) * var(--v) / 100) 6px no-repeat, linear-gradient(var(--sunken) 0 0) center / 100% 6px no-repeat; cursor: pointer; }
input::-webkit-slider-thumb { appearance: none; width: 26px; height: 26px; border: max(var(--bw), 2px) solid var(--accent); border-radius: var(--r-pill); background: var(--surface); }
input::-moz-range-thumb { box-sizing: border-box; width: 26px; height: 26px; border: max(var(--bw), 2px) solid var(--accent); border-radius: var(--r-pill); background: var(--surface); }
input:focus-visible { outline: 3px solid var(--accent); outline-offset: 5px; }`,
    init: (root) => { const i = root.querySelector('input'); i.addEventListener('input', () => { root.querySelector('.w').style.setProperty('--v', i.value); root.querySelector('output').value = i.value; }); } },

  { id: 'tags', name: 'Tag input', note: 'Enter adds, Backspace removes the last one. Every tag has its own remove button.',
    html: `<div class="tags"><ul></ul><input aria-label="Add a tag" placeholder="Add a tag" size="10"></div>`,
    css: `.tags { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; width: min(340px, 100%); box-sizing: border-box; padding: 9px; border: max(var(--bw), 1.5px) solid var(--line); border-radius: var(--r); background: var(--surface); cursor: text; } .tags:focus-within { outline: 3px solid var(--accent); outline-offset: 1px; }
ul { display: contents; list-style: none; } li { display: flex; align-items: center; padding-left: 12px; border-radius: var(--r-pill); background: var(--accent); color: var(--accent-ink); font: 600 15px var(--font); animation: in var(--t) var(--ease); }
li button { width: 32px; height: 34px; border: 0; background: none; color: inherit; font: 18px var(--font); cursor: pointer; } input { flex: 1; min-width: 90px; height: 34px; border: 0; outline: 0; background: none; color: var(--ink); font: 400 16px var(--font); } input::placeholder { color: var(--muted); }
@keyframes in { from { transform: scale(.6); opacity: 0; } }`,
    init: (root) => { const u = root.querySelector('ul'), i = root.querySelector('input'); const add = (t) => { const l = document.createElement('li'), b = document.createElement('button'); l.textContent = t; b.textContent = '×'; b.setAttribute('aria-label', `Remove ${t}`); b.addEventListener('click', () => { l.remove(); i.focus(); }); l.append(b); u.append(l); }; ['type', 'colour', 'motion'].forEach(add); i.addEventListener('keydown', (e) => { if (e.key === 'Enter' && i.value.trim()) { e.preventDefault(); add(i.value.trim()); i.value = ''; } else if (e.key === 'Backspace' && !i.value) u.lastElementChild?.remove(); }); root.querySelector('.tags').addEventListener('click', (e) => e.target.classList.contains('tags') && i.focus()); } },

  { id: 'rating', name: 'Rating', note: 'Radio buttons, so arrow keys work.',
    html: `<fieldset><legend>Rate it</legend>${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rate" value="${n}" aria-label="${n} of 5"${n === 4 ? ' checked' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8Z"/></svg></label>`).join('')}</fieldset>`,
    css: `fieldset { display: flex; margin: 0; padding: 0; border: 0; } legend { padding: 0 0 6px; font: 600 15px var(--font); color: var(--ink); } label { position: relative; display: grid; place-items: center; width: 44px; height: 48px; cursor: pointer; } input { position: absolute; opacity: 0; }
svg { width: 34px; fill: var(--accent); stroke: var(--accent); stroke-width: 1.5; stroke-linejoin: round; transition: transform var(--t) var(--ease); } label:has(:checked) ~ label svg { fill: none; } label:hover svg, label:has(:checked) svg { transform: scale(1.14); } label:has(:focus-visible) { outline: 3px solid var(--accent); border-radius: var(--r); }` },
] };
