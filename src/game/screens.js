// The words and plain screens of the game, built here so the page itself stays as it is: the title, the line under the view that
// says what the hand can do, the black of a catch, the dark of a hiding spot, and the closing words at dawn.
// Nothing here is made in capture mode.
import { WORDS, isKeys } from './input.js';

// R396 B (lead mails 646 and 675 of Dec 16, 2026): the same notice is shown once. A shut hiding spot's line is the hand's prompt
// while the spot is looked at, and for 2.5 s after a use of it the body says it again with a period; the two stood one over the
// other. The timed line is not SHOWN while the prompt that is shown is not empty and says the same: the same letters, or the
// same but for one period at the end of one of them. Nothing else is made alike: no case, no spaces, no second period. What
// the body says and until when is not changed; with no prompt shown (looked away, the tablet up) the timed line shows alone.
export const sameNotice = (said, prompt) => typeof said === 'string' && typeof prompt === 'string' && prompt !== '' && (said === prompt || said === prompt + '.' || prompt === said + '.');

// hideView (config/rules.json, stage.hide): what the eyes get inside a hiding spot. dim: how much black lies over the open band
// (0 none, 1 all); band: the band's four heights in hundredths of the view's height, from the top: black down to, clear from,
// clear to, black from. The headset reads the same numbers.
// settings: the player's own settings (settings.js, R308), or null: then the title has no line for them.
export function buildScreens(projectName, hideView, settings = null) {
  const el = (tag, css, text = '') => { const e = document.createElement(tag); e.style.cssText = css; e.textContent = text; return e; };
  const root = el('div', 'position:fixed;inset:0;pointer-events:none;font:16px/1.5 system-ui,sans-serif;color:#d8d2c4;user-select:none');
  root.id = 'screens';
  // the dark of a hiding spot is made again whenever its numbers change (the tuning panel, a test's set: R81 c) or the kind of spot does.
  // One slot at eye height for every spot as shipped; with stage.hide.byKind on, each kind of spot has its own shape (R63 b, stage.hide.views):
  // a band across the view (its four heights from the top) or, with upright, a gap down it (its four places from the left).
  const hide = el('div', 'position:absolute;inset:0;opacity:0'); let hideIs = '';
  const hideLook = (kind) => {
    const V = (hideView.byKind && hideView.views?.[kind]) || hideView, [b0, b1, b2, b3] = V.band, dim = `rgba(0,0,0,${V.dim})`;
    const g = `linear-gradient(${V.upright ? 'to right,' : ''}#000 0,#000 ${b0}%,${dim} ${b1}%,${dim} ${b2}%,#000 ${b3}%,#000 100%)`;
    if (g !== hideIs) { hideIs = g; hide.style.background = g; }
    return V;
  };
  hideLook();
  const black = el('div', 'position:absolute;inset:0;background:#000;opacity:0');
  // the two lines under the view stand on a dark ground of their own, so that they can be read on a lit, pale wall too (R54)
  const GROUND = 'position:absolute;left:50%;transform:translateX(-50%);width:max-content;max-width:90%;text-align:center;padding:3px 12px;border-radius:4px;background:rgba(0,0,0,0.62);display:none;text-shadow:0 1px 3px #000,0 0 8px #000';
  const prompt = el('div', GROUND + ';bottom:16%');
  const said = el('div', GROUND + ';bottom:22%;color:#e6c79a');
  const show = (e, text) => { set(e, text); e.style.display = text ? 'block' : 'none'; };
  // R234: inside a hiding spot the two lines stand on the black, not on the opening. The hand's words stand in the middle of the
  // lower black, under the opening, always; the line that was said in the middle of the upper black. Both places come from the
  // band's own numbers (the black from, the black down to), so a change of the band moves the lines with it. Where a spot's look
  // has no black below or above (a gap down the view, or no black at all: stage.hide.byKind), that line stays where it stands
  // outside a spot.
  let linesAre = '';
  const lineAt = (e, mid, home) => { const s = e.style; if (mid === null) { s.top = 'auto'; s.bottom = home + '%'; s.transform = 'translateX(-50%)'; } else { s.top = mid + '%'; s.bottom = 'auto'; s.transform = 'translate(-50%,-50%)'; } };
  const lines = (k, V) => {
    const in_ = k > 0 && !V.upright, under = in_ && V.band[3] < 100 ? (V.band[3] + 100) / 2 : null, over = in_ && V.band[0] > 0 ? V.band[0] / 2 : null, key = under + ' ' + over;
    if (key !== linesAre) { linesAre = key; lineAt(prompt, under, 16); lineAt(said, over, 22); }
  };
  // where a line stands: its top and its bottom in hundredths of the view's height from the top (null while it is not shown; for tests)
  const span = (e) => { if (e.style.display === 'none') return null; const r = e.getBoundingClientRect(), h = root.getBoundingClientRect().height || 1; return [+(r.top / h * 100).toFixed(1), +(r.bottom / h * 100).toFixed(1)]; };
  // the closing words at dawn stand on the same dark ground, low in the view and clear of the bright window of the front doors, and over
  // the black that closes the night, not under it (R81 b): they are at full strength from when they come until the title
  const words = el('div', GROUND.replace('display:none', 'display:block') + ';bottom:20%;font-size:26px;opacity:0');
  const dot = el('div', 'position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:2px;background:rgba(216,210,196,.55);opacity:0');
  const title = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.82);pointer-events:auto;cursor:pointer;text-align:center');
  const name = el('div', 'font:600 56px/1.1 Georgia,serif;letter-spacing:.04em;margin-bottom:18px', projectName);
  const last = el('div', 'max-width:70ch;min-height:1.5em;color:#e6c79a;margin-bottom:26px');
  const start = el('div', 'font-size:20px;margin-bottom:26px');
  const help = el('div', 'max-width:76ch;color:#9a958a;font-size:14px;white-space:pre-line');
  // the start line and the help name the keys or buttons of whatever the player holds (input.js, WORDS)
  const source = (w) => { setFor = isKeys(w); setDraw(); start.textContent = w.start; help.textContent = ['You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.', ...w.help, 'Grey-box stand-ins: nothing here is final.'].join('\n'); };
  title.append(name, last, start, help);
  // R308: the settings of a player at a keyboard and mouse, reached from the title: one line at the foot of the title, clear of
  // the lines in its middle, which opens a short list above it. A click on the line or in the list does not start the night.
  let setLine = null, setList = null, setOpen = false, setFor = true;
  const setDraw = () => {
    if (!settings) return;
    setLine.style.display = setFor ? 'block' : 'none'; setLine.textContent = setOpen ? 'Settings (click to close)' : 'Settings';
    setList.style.display = setFor && setOpen ? 'block' : 'none';
    // the open list stands in the column of the title, under the help lines, so that it covers none of them; the column is then
    // held clear of the line at the foot. Shut, the title is as it was before the list was ever opened.
    title.style.paddingBottom = setFor && setOpen ? '11vh' : '';
    if (!setOpen) return;
    setList.replaceChildren(...settings.rows().map((r) => {
      const row = el('div', 'display:flex;gap:14px;justify-content:space-between;align-items:center;padding:3px 0');
      const btn = (text, dir) => { const b = el('span', 'cursor:pointer;padding:1px 10px;border:1px solid #6a665c;border-radius:4px;color:#d8d2c4', text); b.dataset.row = r.name; b.dataset.dir = dir; b.addEventListener('click', (e) => { e.stopPropagation(); settings.step(r.name, dir); setDraw(); }); return b; };
      const steps = el('span', 'display:flex;gap:8px');
      if (r.less) steps.append(btn(r.less, -1)); steps.append(btn(r.more, 1));
      row.append(el('span', '', r.words), steps);
      return row;
    }));
  };
  if (settings) {
    setLine = el('div', 'position:absolute;left:50%;transform:translateX(-50%);bottom:5%;padding:2px 14px;cursor:pointer;color:#9a958a;font-size:14px;text-decoration:underline');
    setList = el('div', 'margin-top:16px;min-width:44ch;padding:10px 16px;border-radius:6px;background:#0a0a0a;border:1px solid #3a3835;text-align:left;font-size:15px;cursor:default;display:none');
    setLine.id = 'settings-line'; setList.id = 'settings-list';
    setLine.addEventListener('click', (e) => { e.stopPropagation(); setOpen = !setOpen; setDraw(); });
    setList.addEventListener('click', (e) => e.stopPropagation());
    title.append(setList, setLine);
  }
  source(WORDS.keys);
  root.append(hide, dot, said, prompt, black, words, title);
  document.body.append(root);
  let onStart = null;
  title.addEventListener('click', () => onStart?.());
  addEventListener('keydown', (e) => { if (title.style.display !== 'none' && (e.code === 'Enter' || e.code === 'Space')) onStart?.(); });
  const set = (e, text) => { if (e.textContent !== text) e.textContent = text; };
  return {
    root, source,
    // for tests and for whoever opens the list without a click: settingsOpen(true | false); answers whether it is open now
    settingsOpen(on) { if (settings && setFor && on !== undefined) { setOpen = !!on; setDraw(); } return !!settings && setFor && setOpen; },
    title(line, fn) { onStart = fn; setOpen = false; setDraw(); set(last, line ?? ''); title.style.display = 'flex'; show(prompt, ''); show(said, ''); words.style.opacity = 0; hide.style.opacity = 0; dot.style.opacity = 0; },
    night() { title.style.display = 'none'; black.style.opacity = 0; dot.style.opacity = 1; },
    get titleUp() { return title.style.display !== 'none'; },
    prompt(text) { show(prompt, text); }, say(text) { show(said, text); },
    black(k) { black.style.opacity = k; }, dot(k) { dot.style.opacity = k; }, hidden(k, kind) { lines(k, hideLook(kind)); hide.style.opacity = k; },
    words(text, k) { set(words, text); words.style.opacity = k; },
    // what is on the screen in words. title: is the title up; name, last, start, help: its four lines (last is the line on the
    // night before, '' on the first); prompt, said: the two lines under the view; words: the closing words at dawn ('' when
    // they are not showing) and closing: are they showing; black: 0 to 1; hidden: 0 to 1, how dark the hiding slit is; dot: 0 to 1
    // promptAt, saidAt: where the two lines stand, top and bottom in hundredths of the view's height (null while not shown)
    // settings (R308): null where the title has no settings (a scripted player, the Film setting) or the player holds no keyboard;
    // else { line (its words), open, rows: [{ name, words, less, more }] } (the rows of the list, shown while it is open)
    text() {
      const up = title.style.display !== 'none', closing = Number(words.style.opacity) > 0;
      return { title: up, name: name.textContent, last: last.textContent, start: start.textContent, help: help.textContent.split('\n'), prompt: prompt.textContent, said: said.textContent,
        words: closing ? words.textContent : '', closing, black: Number(black.style.opacity), hidden: Number(hide.style.opacity), dot: Number(dot.style.opacity),
        promptAt: span(prompt), saidAt: span(said), settings: settings && setFor ? { line: setLine.textContent, open: setOpen, rows: settings.rows() } : null };
    },
  };
}
