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

// R426 (lead mails 771 and 883 of Dec 17, 2026): in a headset the tablet covers nothing, so the hand's words are shown with it up
// (R51), and the reason a hiding spot is shut lay over the tablet in both eyes. While the tablet is up in a headset that one
// reason is left out of the picture, in both its shapes: the prompt of a shut spot that is looked at (`prompt`), and the timed
// line the body says at a use of it (`said`, the body's saidAbout 'shut spot'). Nothing is kept from one picture to the next and
// no time is touched: the timed line runs on behind the tablet, so with the tablet down again there is what there would be
// anyway: the prompt if the spot is still looked at, else the timed line for what is left of its time, else nothing.
// Every other prompt and timed line, a flat page, and the tablet down are not asked about here: both answers are false.
export const leftOut = ({ headset, tablet, focus, saidAbout }) => {
  const up = !!headset && !!tablet;
  return { prompt: up && focus?.kind === 'hide' && !focus.open, said: up && saidAbout === 'shut spot' };
};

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
  // R416: on a flat page the tablet, held up, stands over the lower part of the view, and the timed line lay over the end of its
  // job line. clearOf(top): the top of the tablet's slab in the picture now drawn, in hundredths of the view's height from the top
  // of the view (tablet.top()), or null where there is nothing to stand clear of (the tablet down, a headset). Where the timed
  // line has its ordinary place it then stands with its foot OVER hundredths (one) over that edge, and never lower than its ordinary
  // place: it rides up on the tablet's top edge as the tablet comes up and comes down with it. Its words, its size and how long
  // it stays are untouched. A line that a hiding spot's black has placed (R234, below) stays where that put it.
  const OVER = 1;
  let saidMid = null, tabletTop = null, saidIs = 'null 22';
  const placeSaid = () => {
    const home = saidMid === null && tabletTop !== null ? Math.max(22, +(100 - tabletTop + OVER).toFixed(2)) : 22, key = saidMid + ' ' + home;
    if (key !== saidIs) { saidIs = key; lineAt(said, saidMid, home); }
  };
  let linesAre = '';
  const lineAt = (e, mid, home) => { const s = e.style; if (mid === null) { s.top = 'auto'; s.bottom = home + '%'; s.transform = 'translateX(-50%)'; } else { s.top = mid + '%'; s.bottom = 'auto'; s.transform = 'translate(-50%,-50%)'; } };
  const lines = (k, V) => {
    const in_ = k > 0 && !V.upright, under = in_ && V.band[3] < 100 ? (V.band[3] + 100) / 2 : null, over = in_ && V.band[0] > 0 ? V.band[0] / 2 : null, key = under + ' ' + over;
    if (key !== linesAre) { linesAre = key; lineAt(prompt, under, 16); saidMid = over; placeSaid(); }
  };
  // where a line stands: its top and its bottom in hundredths of the view's height from the top (null while it is not shown; for tests)
  const span = (e) => { if (e.style.display === 'none') return null; const r = e.getBoundingClientRect(), h = root.getBoundingClientRect().height || 1; return [+(r.top / h * 100).toFixed(1), +(r.bottom / h * 100).toFixed(1)]; };
  // the closing words at dawn stand on the same dark ground, low in the view and clear of the bright window of the front doors, and over
  // the black that closes the night, not under it (R81 b): they are at full strength from when they come until the title
  const words = el('div', GROUND.replace('display:none', 'display:block') + ';bottom:20%;font-size:26px;opacity:0');
  const dot = el('div', 'position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:2px;background:rgba(216,210,196,.55);opacity:0');
  // R394 (lead mails 502 and 511 of Dec 16, 2026): on a narrow view (375 wide) the lines of the title stood flush to its two
  // edges and the open list of the settings was wider than the view (from -18 to 393). The title keeps a margin at its sides,
  // and the list is as wide as it was wherever there is room and no wider than the view lets it be where there is not (44ch
  // and its own edges are the 44ch + 34px here). The lines themselves are as they were. On a view of 660 wide or more nothing
  // stands anywhere else than it did (tools/titlefit.mjs lays the two beside each other).
  const title = el('div', 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.82);pointer-events:auto;cursor:pointer;text-align:center;box-sizing:border-box;padding-left:16px;padding-right:16px');
  const name = el('div', 'font:600 56px/1.1 Georgia,serif;letter-spacing:.04em;margin-bottom:18px', projectName);
  const last = el('div', 'max-width:70ch;min-height:1.5em;color:#e6c79a;margin-bottom:26px');
  const start = el('div', 'font-size:20px;margin-bottom:26px');
  const help = el('div', 'max-width:76ch;color:#9a958a;font-size:14px;white-space:pre-line');
  // the start line and the help name the keys or buttons of whatever the player holds (input.js, WORDS)
  const source = (w) => { setFor = isKeys(w); setDraw(); start.textContent = w.start; help.textContent = ['You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.', ...w.help, 'Grey-box stand-ins: nothing here is final.'].join('\n'); fit(); };
  title.append(name, last, start, help);
  // R394b (lead mail 569 of Dec 16, 2026): a title taller than its view. Before, the column was squeezed: its pieces were made
  // lower than their own words, and the words of one lay on the next (at 375 by 667 with a long line of the night before and
  // the settings open: the name a pixel over the top, that line a pixel into Start). No piece is squeezed now. Where the column
  // as built does not fit, the gaps between its pieces are the short ones (GAPS: as built, short); where it still does not, the
  // title is laid from its top and can be scrolled, the line of the settings last in it, so the first and the last piece are
  // both reached. Where the column fits as built (every view that was wide and high enough before) nothing stands elsewhere
  // than it did: the three ways are tried in order and the first that fits is kept. No size of words or of a button changes.
  for (const e of [name, last, start, help]) e.style.flexShrink = '0';
  const GAPS = [[name, 'marginBottom', 18, 10], [last, 'marginBottom', 26, 14], [start, 'marginBottom', 26, 14]];
  const FOOT = 'position:absolute;left:50%;transform:translateX(-50%);bottom:5%;', FOOT_LAST = 'position:static;transform:none;flex-shrink:0;margin-top:14px;';
  const lay = (short, scroll) => {
    for (const [e, k, built, less] of GAPS) e.style[k] = (short ? less : built) + 'px';
    const open = !!settings && setFor && setOpen, s = title.style;
    s.justifyContent = scroll ? 'flex-start' : 'center'; s.overflowY = scroll ? 'auto' : ''; s.paddingTop = scroll ? '12px' : '';
    // the open list holds the column clear of the line at the foot (11vh); scrolled, that line is in the column itself
    s.paddingBottom = scroll ? '16px' : open ? '11vh' : '';
    if (setLine) setLine.style.cssText = (scroll ? FOOT_LAST : FOOT) + 'padding:2px 14px;cursor:pointer;color:#9a958a;font-size:14px;text-decoration:underline;display:' + (setFor ? 'block' : 'none');
    if (setList) setList.style.marginTop = (short ? 10 : 16) + 'px';
    title.dataset.fit = scroll ? 'scrolled' : short ? 'short gaps' : 'as built';
  };
  // does the column stand whole in its room: from the top of its first piece to the bottom of its last, against the height of
  // the title less what is kept free under it
  // Lead mails 637 and 639 of Dec 16, 2026: and clear of the line at the foot. That line is not of the column; with the list shut
  // nothing held the column off it, and on a low view the last help lines lay under it. The column must end CLEAR pixels or more
  // over the line's box, the list shut or open; else the next way is taken. (Scrolled, the line is the column's last piece.)
  const CLEAR = 8;
  const fits = () => {
    const flow = [name, last, start, help, setList].filter((e) => e && e.style.display !== 'none');
    const c = getComputedStyle(title), room = title.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom);
    const end = flow.at(-1).getBoundingClientRect().bottom;
    if (end - flow[0].getBoundingClientRect().top > room + 0.5) return false;
    return !(setLine && setFor) || end + CLEAR <= setLine.getBoundingClientRect().top + 0.5;
  };
  // top: the title is shown anew, from its top. Else a scrolled title stays where it was scrolled to (as far as it still goes).
  // Said outright each time: the browser keeps the place of a scrolled piece through a turn in which it is not scrolled.
  const fit = (top) => {
    if (title.style.display === 'none') return;
    const at = top || title.dataset.fit !== 'scrolled' ? 0 : title.scrollTop;
    lay(false, false); if (fits()) return; lay(true, false); if (fits()) return; lay(true, true); title.scrollTop = at;
  };
  addEventListener('resize', () => fit());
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
    if (!setOpen) { fit(); return; }
    setList.replaceChildren(...settings.rows().map((r) => {
      const row = el('div', 'display:flex;gap:14px;justify-content:space-between;align-items:center;padding:3px 0');
      const btn = (text, dir) => { const b = el('span', 'cursor:pointer;padding:1px 10px;border:1px solid #6a665c;border-radius:4px;color:#d8d2c4', text); b.dataset.row = r.name; b.dataset.dir = dir; b.addEventListener('click', (e) => { e.stopPropagation(); settings.step(r.name, dir); setDraw(); }); return b; };
      const steps = el('span', 'display:flex;gap:8px');
      if (r.less) steps.append(btn(r.less, -1)); steps.append(btn(r.more, 1));
      row.append(el('span', '', r.words), steps);
      return row;
    }));
    fit();
  };
  if (settings) {
    setLine = el('div', 'position:absolute;left:50%;transform:translateX(-50%);bottom:5%;padding:2px 14px;cursor:pointer;color:#9a958a;font-size:14px;text-decoration:underline');
    setList = el('div', 'margin-top:16px;flex-shrink:0;min-width:min(44ch + 34px,100%);max-width:100%;box-sizing:border-box;padding:10px 16px;border-radius:6px;background:#0a0a0a;border:1px solid #3a3835;text-align:left;font-size:15px;cursor:default;display:none');
    setLine.id = 'settings-line'; setList.id = 'settings-list';
    setLine.addEventListener('click', (e) => { e.stopPropagation(); setOpen = !setOpen; setDraw(); });
    setList.addEventListener('click', (e) => e.stopPropagation());
    title.append(setList, setLine);
  }
  source(WORDS.keys);
  root.append(hide, dot, said, prompt, black, words, title);
  document.body.append(root);
  let onStart = null;
  // a press that moved the scrolled title, or that lies on its scroll bar, does not start the night
  let pressedAt = null;
  title.addEventListener('pointerdown', () => { pressedAt = title.scrollTop; });
  // R421 (lead mails 732 and 736 of Dec 16, 2026): the player's own start is taken at a title that is there to be played, and
  // not before. MEASURED by the lead before this: Enter or Space while the page was still loading started a night behind the
  // loading picture, and a key held down from before the title started one by its repeat.
  //   - on: the page's loop is running (open(), told once by src/main.js as it puts the loop on). Before that, and on a page
  //     that could not start, neither a click nor a key starts a night.
  //   - a click starts once the loop is on. The title is words of the page, not of the picture: a click reaches it only where
  //     it is the uppermost thing under the mouse, so a click on something laid over the title was never taken.
  //   - a key has nothing to say where the player looks, so it waits for more (armed): a picture of this title has been drawn
  //     with nothing laid over the whole of the title, and the loop has come round again, so that picture has been shown.
  //     pictured() is called once for each picture of the title (game.js: frame). Each title is armed anew.
  //   - the key is a fresh press: its repeats do nothing, a key that is still down from before does nothing, and nothing is
  //     kept: a press that came too early is gone, the player presses again.
  // Laid over the whole of it: at the middle and at the four corners of the title's box the uppermost thing is not one of
  // these screens. A panel at a side (the tuning panel, the button into VR) covers no corner on its far side. Whatever
  // lies over it is found by its place, not by its name. The scripted player, the headset's trigger and a test's
  // __game.start() do not come through here and are as they were.
  let on = false, clear = 0, armed = false;
  const down = new Set();
  const covered = () => {
    const r = title.getBoundingClientRect(), x0 = Math.max(r.left, 0), y0 = Math.max(r.top, 0), x1 = Math.min(r.right, innerWidth), y1 = Math.min(r.bottom, innerHeight);
    if (x1 - x0 < 3 || y1 - y0 < 3) return false;              // no box to lie over
    return [[0.5, 0.5], [0, 0], [1, 0], [0, 1], [1, 1]].every(([u, v]) => { const e = document.elementFromPoint(x0 + 1 + u * (x1 - x0 - 2), y0 + 1 + v * (y1 - y0 - 2)); return !!e && !root.contains(e); });
  };
  const up = () => title.style.display !== 'none';
  title.addEventListener('click', (e) => { const p = pressedAt; pressedAt = null; if ((p !== null && title.scrollTop !== p) || (e.target === title && e.offsetX >= title.clientWidth)) return; if (on) onStart?.(); });
  const startKey = (e) => e.code === 'Enter' || e.code === 'Space';
  addEventListener('keydown', (e) => {
    if (!startKey(e)) return;
    const fresh = !e.repeat && !down.has(e.code);
    down.add(e.code);
    if (fresh && on && armed && up() && !covered()) onStart?.();
  });
  addEventListener('keyup', (e) => { down.delete(e.code); });
  addEventListener('blur', () => { down.clear(); });           // a key let go while the page was not listening is not held against the next press
  const set = (e, text) => { if (e.textContent !== text) e.textContent = text; };
  return {
    root, source,
    // for tests and for whoever opens the list without a click: settingsOpen(true | false); answers whether it is open now
    settingsOpen(on) { if (settings && setFor && on !== undefined) { setOpen = !!on; setDraw(); } return !!settings && setFor && setOpen; },
    title(line, fn) { onStart = fn; setOpen = false; setDraw(); set(last, line ?? ''); title.style.display = 'flex'; fit(true); show(prompt, ''); show(said, ''); words.style.opacity = 0; hide.style.opacity = 0; dot.style.opacity = 0; },
    night() { title.style.display = 'none'; black.style.opacity = 0; dot.style.opacity = 1; clear = 0; armed = false; },
    // R421: the page's loop is on; and one picture of the title is being drawn (see above)
    open() { on = true; },
    pictured() { if (armed || !on || !up()) return; clear = covered() ? 0 : clear + 1; if (clear >= 2) armed = true; },
    get titleUp() { return title.style.display !== 'none'; },
    prompt(text) { show(prompt, text); }, say(text) { show(said, text); },
    clearOf(top) { const t = Number.isFinite(top) ? top : null; if (t !== tabletTop) { tabletTop = t; placeSaid(); } },
    black(k) { black.style.opacity = k; }, dot(k) { dot.style.opacity = k; }, hidden(k, kind) { lines(k, hideLook(kind)); hide.style.opacity = k; },
    words(text, k) { set(words, text); words.style.opacity = k; },
    // what is on the screen in words. title: is the title up; name, last, start, help: its four lines (last is the line on the
    // night before, '' on the first); prompt, said: the two lines under the view; words: the closing words at dawn ('' when
    // they are not showing) and closing: are they showing; black: 0 to 1; hidden: 0 to 1, how dark the hiding slit is; dot: 0 to 1
    // promptAt, saidAt: where the two lines stand, top and bottom in hundredths of the view's height (null while not shown)
    // starts (R421): what would start a night from the title now, { click, key }: both false while no title is up
    // settings (R308): null where the title has no settings (a scripted player, the Film setting) or the player holds no keyboard;
    // else { line (its words), open, rows: [{ name, words, less, more }] } (the rows of the list, shown while it is open)
    text() {
      const up = title.style.display !== 'none', closing = Number(words.style.opacity) > 0;
      return { title: up, name: name.textContent, last: last.textContent, start: start.textContent, help: help.textContent.split('\n'), prompt: prompt.textContent, said: said.textContent,
        words: closing ? words.textContent : '', closing, black: Number(black.style.opacity), hidden: Number(hide.style.opacity), dot: Number(dot.style.opacity),
        promptAt: span(prompt), saidAt: span(said), starts: { click: up && on, key: up && on && armed }, settings: settings && setFor ? { line: setLine.textContent, open: setOpen, rows: settings.rows() } : null };
    },
  };
}
