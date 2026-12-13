// The words and plain screens of the game, built here so the page itself stays as it is: the title, the line under the view that
// says what the hand can do, the black of a catch, the dark of a hiding spot, and the closing words at dawn.
// Nothing here is made in capture mode.
import { WORDS } from './input.js';

// hideView (config/rules.json, stage.hide): what the eyes get inside a hiding spot. dim: how much black lies over the open band
// (0 none, 1 all); band: the band's four heights in hundredths of the view's height, from the top: black down to, clear from,
// clear to, black from. The headset reads the same numbers.
export function buildScreens(projectName, hideView) {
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
  const source = (w) => { start.textContent = w.start; help.textContent = ['You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.', ...w.help, 'Grey-box stand-ins: nothing here is final.'].join('\n'); };
  source(WORDS.keys);
  title.append(name, last, start, help);
  root.append(hide, dot, said, prompt, black, words, title);
  document.body.append(root);
  let onStart = null;
  title.addEventListener('click', () => onStart?.());
  addEventListener('keydown', (e) => { if (title.style.display !== 'none' && (e.code === 'Enter' || e.code === 'Space')) onStart?.(); });
  const set = (e, text) => { if (e.textContent !== text) e.textContent = text; };
  return {
    root, source,
    title(line, fn) { onStart = fn; set(last, line ?? ''); title.style.display = 'flex'; show(prompt, ''); show(said, ''); words.style.opacity = 0; hide.style.opacity = 0; dot.style.opacity = 0; },
    night() { title.style.display = 'none'; black.style.opacity = 0; dot.style.opacity = 1; },
    get titleUp() { return title.style.display !== 'none'; },
    prompt(text) { show(prompt, text); }, say(text) { show(said, text); },
    black(k) { black.style.opacity = k; }, dot(k) { dot.style.opacity = k; }, hidden(k, kind) { lines(k, hideLook(kind)); hide.style.opacity = k; },
    words(text, k) { set(words, text); words.style.opacity = k; },
    // what is on the screen in words. title: is the title up; name, last, start, help: its four lines (last is the line on the
    // night before, '' on the first); prompt, said: the two lines under the view; words: the closing words at dawn ('' when
    // they are not showing) and closing: are they showing; black: 0 to 1; hidden: 0 to 1, how dark the hiding slit is; dot: 0 to 1
    // promptAt, saidAt: where the two lines stand, top and bottom in hundredths of the view's height (null while not shown)
    text() {
      const up = title.style.display !== 'none', closing = Number(words.style.opacity) > 0;
      return { title: up, name: name.textContent, last: last.textContent, start: start.textContent, help: help.textContent.split('\n'), prompt: prompt.textContent, said: said.textContent,
        words: closing ? words.textContent : '', closing, black: Number(black.style.opacity), hidden: Number(hide.style.opacity), dot: Number(dot.style.opacity),
        promptAt: span(prompt), saidAt: span(said) };
    },
  };
}
