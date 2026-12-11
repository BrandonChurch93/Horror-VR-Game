// The words and plain screens of the game, built here so the page itself stays as it is: the title, the line under the view that
// says what the hand can do, the black of a catch, the dark of a hiding spot, and the closing words at dawn.
// Nothing here is made in capture mode.
export function buildScreens(projectName) {
  const el = (tag, css, text = '') => { const e = document.createElement(tag); e.style.cssText = css; e.textContent = text; return e; };
  const root = el('div', 'position:fixed;inset:0;pointer-events:none;font:16px/1.5 system-ui,sans-serif;color:#d8d2c4;user-select:none');
  root.id = 'screens';
  const hide = el('div', 'position:absolute;inset:0;opacity:0;background:linear-gradient(#000 0,#000 38%,rgba(0,0,0,.25) 44%,rgba(0,0,0,.25) 56%,#000 62%,#000 100%)');
  const black = el('div', 'position:absolute;inset:0;background:#000;opacity:0');
  const prompt = el('div', 'position:absolute;left:0;right:0;bottom:16%;text-align:center;text-shadow:0 1px 3px #000,0 0 8px #000');
  const said = el('div', 'position:absolute;left:0;right:0;bottom:22%;text-align:center;color:#e6c79a;text-shadow:0 1px 3px #000,0 0 8px #000');
  const words = el('div', 'position:absolute;left:0;right:0;top:42%;text-align:center;font-size:26px;text-shadow:0 1px 3px #000,0 0 10px #000;opacity:0');
  const dot = el('div', 'position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:2px;background:rgba(216,210,196,.55);opacity:0');
  const title = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.82);pointer-events:auto;cursor:pointer;text-align:center');
  const name = el('div', 'font:600 56px/1.1 Georgia,serif;letter-spacing:.04em;margin-bottom:18px', projectName);
  const last = el('div', 'max-width:70ch;min-height:1.5em;color:#e6c79a;margin-bottom:26px');
  const start = el('div', 'font-size:20px;margin-bottom:26px', 'Click to start the night');
  const help = el('div', 'max-width:76ch;color:#9a958a;font-size:14px;white-space:pre-line',
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.\n' +
    'Mouse: look.  W A S D: walk.  Shift: run.  Ctrl: sneak.  C: crouch.  F: flashlight.\n' +
    'E: use, and hold E to fix.  Click: pick up, then throw.  Tab: tablet.  1 to 9: cameras.\n' +
    'Grey-box stand-ins: nothing here is final.');
  title.append(name, last, start, help);
  root.append(hide, dot, said, prompt, words, black, title);
  document.body.append(root);
  let onStart = null;
  title.addEventListener('click', () => onStart?.());
  addEventListener('keydown', (e) => { if (title.style.display !== 'none' && (e.code === 'Enter' || e.code === 'Space')) onStart?.(); });
  const set = (e, text) => { if (e.textContent !== text) e.textContent = text; };
  return {
    root,
    title(line, fn) { onStart = fn; set(last, line ?? ''); title.style.display = 'flex'; set(prompt, ''); set(said, ''); words.style.opacity = 0; hide.style.opacity = 0; dot.style.opacity = 0; },
    night() { title.style.display = 'none'; black.style.opacity = 0; dot.style.opacity = 1; },
    get titleUp() { return title.style.display !== 'none'; },
    prompt(text) { set(prompt, text); }, say(text) { set(said, text); },
    black(k) { black.style.opacity = k; }, dot(k) { dot.style.opacity = k; }, hidden(k) { hide.style.opacity = k; },
    words(text, k) { set(words, text); words.style.opacity = k; },
    text() { return { title: title.style.display !== 'none', last: last.textContent, prompt: prompt.textContent, said: said.textContent, words: Number(words.style.opacity) > 0 ? words.textContent : '', black: Number(black.style.opacity) }; },
  };
}
