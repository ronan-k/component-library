// Each component: plain HTML, CSS that only reads the style roles, and an optional init(root).
export default { id: 'actions', name: 'Actions', items: [
  { id: 'button', name: 'Button', size: 'wide', note: 'Primary, secondary and quiet. Pressing moves it the way the style moves.',
    html: `<div class="row">
  <button class="btn">Continue</button>
  <button class="btn second">Preview</button>
  <button class="btn quiet">Skip</button>
</div>`,
    css: `.row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: center; }
.btn { min-height: 48px; padding: 0 22px; border: var(--bw) solid var(--accent); border-radius: var(--r-pill); background: var(--accent); color: var(--accent-ink); font: 600 16px var(--font); box-shadow: var(--shadow); cursor: pointer; transition: transform var(--t) var(--ease), box-shadow var(--t) var(--ease); }
.btn:active { transform: var(--press); box-shadow: none; }
.second { background: var(--surface); color: var(--ink); border-color: var(--line); }
.quiet { background: none; border-color: transparent; color: var(--ink); box-shadow: none; text-decoration: underline; text-underline-offset: 4px; }` },

  { id: 'button-status', name: 'Status button', bare: true, note: 'Shrinks, works, then says it is done. The result stays in the button.',
    html: `<button class="btn" aria-live="polite"><span class="label">Save changes</span></button>`,
    css: `.btn { display: grid; place-items: center; width: 190px; height: 52px; padding: 0; border: var(--bw) solid var(--accent); border-radius: var(--r-pill); background: var(--accent); color: var(--accent-ink); font: 600 16px var(--font); box-shadow: var(--shadow); cursor: pointer; transition: width calc(var(--t) * 1.4) var(--ease), background-color var(--t); }
.btn[data-state="busy"] { width: 52px; cursor: progress; }
.btn[data-state="done"] { background: var(--ok); border-color: var(--ok); color: var(--surface); }
.spin { width: 20px; height: 20px; border: 3px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin 700ms linear infinite; }
.hide { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@keyframes spin { to { transform: rotate(1turn); } }`,
    init: (root) => {
      const b = root.querySelector('.btn'), show = (s, h) => { b.dataset.state = s; b.innerHTML = h; };
      b.addEventListener('click', () => {
        if (b.dataset.state === 'busy') return;
        show('busy', '<i class="spin"></i><span class="hide">Saving</span>');
        setTimeout(() => show('done', 'Saved'), 1300);
        setTimeout(() => show('', 'Save changes'), 3400);
      });
    } },

  { id: 'button-hold', name: 'Hold to confirm', bare: true, note: 'For what cannot be undone: keep pressing until it fills. Space and Enter work too.',
    html: `<button class="hold"><span class="fill"></span><span class="label">Hold to delete</span></button>`,
    css: `.hold { position: relative; overflow: hidden; min-width: 210px; height: 52px; border: max(var(--bw), 1.5px) solid var(--alert); border-radius: var(--r-pill); background: var(--surface); color: var(--alert); font: 600 16px var(--font); cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; }
.fill { position: absolute; inset: 0; background: var(--alert); opacity: .22; transform: scaleX(0); transform-origin: 0 0; transition: transform 200ms; }
.hold[data-on] .fill { transform: none; transition: transform 1200ms linear; }
.hold[data-done] { background: var(--alert); color: var(--surface); }
.label { position: relative; }`,
    init: (root) => {
      const b = root.querySelector('.hold'), l = root.querySelector('.label'); let t;
      const start = () => { if (b.dataset.done != null || b.dataset.on != null) return; b.dataset.on = ''; t = setTimeout(() => { b.dataset.done = ''; delete b.dataset.on; l.textContent = 'Deleted'; setTimeout(() => { delete b.dataset.done; l.textContent = 'Hold to delete'; }, 1800); }, 1200); };
      const stop = () => { clearTimeout(t); delete b.dataset.on; };
      b.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel', 'blur', 'keyup'].forEach((e) => b.addEventListener(e, stop));
      b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } });
    } },

  { id: 'toggle', name: 'Switch', note: 'On or off, applied at once. A real checkbox underneath.',
    html: `<div><label class="sw"><input type="checkbox" role="switch" checked><span class="track"></span><span>Notifications</span></label>
<label class="sw"><input type="checkbox" role="switch"><span class="track"></span><span>Weekly summary</span></label></div>`,
    css: `.sw { display: flex; white-space: nowrap; align-items: center; gap: 14px; min-height: 48px; font: 500 17px var(--font); color: var(--ink); cursor: pointer; }
.sw input { position: absolute; opacity: 0; }
.track { position: relative; width: 54px; height: 30px; box-sizing: border-box; border: max(var(--bw), 1.5px) solid var(--ink); border-radius: var(--r-pill); background: var(--sunken); transition: background-color var(--t); }
.track::after { content: ""; position: absolute; left: 3px; top: 50%; width: 20px; height: 20px; margin-top: -10px; border-radius: var(--r-pill); background: var(--ink); transition: transform var(--t) var(--ease), background-color var(--t); }
input:checked + .track { background: var(--accent); }
input:checked + .track::after { transform: translateX(23px); background: var(--accent-ink); }
input:focus-visible + .track { outline: 3px solid var(--accent); outline-offset: 3px; }` },

  { id: 'segmented', name: 'Segmented control', bare: true, note: 'One choice among a few. The marker travels to the new one.',
    html: `<div class="seg" role="radiogroup" aria-label="View"><i class="mark"></i>
  <label><input type="radio" name="view" checked>Day</label>
  <label><input type="radio" name="view">Week</label>
  <label><input type="radio" name="view">Month</label>
</div>`,
    css: `.seg { position: relative; display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr; padding: 4px; border: var(--bw) solid var(--line); border-radius: var(--r-pill); background: var(--sunken); }
.seg label { position: relative; display: grid; place-items: center; min-width: 84px; min-height: 42px; font: 600 16px var(--font); color: var(--ink); cursor: pointer; transition: color var(--t); }
.seg input { position: absolute; opacity: 0; }
.seg label:has(:checked) { color: var(--accent-ink); }
.seg label:has(:focus-visible) { outline: 3px solid var(--accent); outline-offset: 5px; border-radius: var(--r-pill); }
.mark { position: absolute; left: 4px; top: 4px; bottom: 4px; width: calc((100% - 8px) / 3); border-radius: var(--r-pill); background: var(--accent); transition: transform calc(var(--t) * 1.2) var(--ease); }
.seg:has(label:nth-of-type(2) :checked) .mark { transform: translateX(100%); }
.seg:has(label:nth-of-type(3) :checked) .mark { transform: translateX(200%); }` },

  { id: 'like', name: 'Like', bare: true, note: 'The count rolls to its new value, up or down.',
    html: `<button class="like" aria-pressed="false" aria-label="Like, 128"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.6 3.5 9.4A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 8.5 2.7c0 6.2-8.5 11.1-8.5 11.1Z"/></svg><span class="n" aria-hidden="true"><b>128</b><b>129</b></span></button>`,
    css: `.like { display: inline-flex; align-items: center; gap: 10px; height: 50px; padding: 0 20px; border: var(--bw) solid var(--line); border-radius: var(--r-pill); background: var(--surface); color: var(--ink); font: 600 17px var(--font); box-shadow: var(--shadow); cursor: pointer; }
.like svg { width: 24px; fill: none; stroke: currentColor; stroke-width: 2; transition: transform var(--t) var(--ease); }
.like[aria-pressed="true"] svg { fill: var(--accent); stroke: var(--accent); transform: scale(1.18) rotate(-8deg); }
.n { display: grid; height: 24px; line-height: 24px; overflow: hidden; font-variant-numeric: tabular-nums; }
.n b { font-weight: 600; transition: transform calc(var(--t) * 1.4) var(--ease); }
.like[aria-pressed="true"] .n b { transform: translateY(-24px); }`,
    init: (root) => { const b = root.querySelector('.like'); b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', `Like, ${on ? 129 : 128}`); }); } },

  { id: 'stepper', name: 'Stepper', bare: true, note: 'A number between two buttons. The value slides in the direction it went.',
    html: `<div class="step" role="group" aria-label="Seats"><button aria-label="Fewer">−</button><output>2</output><button aria-label="More">+</button></div>`,
    css: `.step { display: inline-grid; grid-template-columns: 50px 62px 50px; align-items: center; border: var(--bw) solid var(--line); border-radius: var(--r); background: var(--surface); overflow: hidden; }
.step button { height: 50px; border: 0; background: none; color: var(--ink); font: 500 24px var(--font); cursor: pointer; }
.step button:hover { background: var(--sunken); } .step button:disabled { color: var(--muted); opacity: .5; cursor: default; }
output { text-align: center; font: var(--display-weight) 25px var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }`,
    init: (root) => {
      const [less, more] = root.querySelectorAll('button'), o = root.querySelector('output');
      const go = (d) => { const v = +o.value + d; if (v < 1 || v > 9) return; o.value = v; less.disabled = v === 1; more.disabled = v === 9; const c = getComputedStyle(o); o.animate([{ transform: `translateY(${d * 16}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: parseFloat(c.getPropertyValue('--t')) || 200, easing: c.getPropertyValue('--ease').trim() || 'ease' }); };
      less.addEventListener('click', () => go(-1)); more.addEventListener('click', () => go(1));
    } },
] };
