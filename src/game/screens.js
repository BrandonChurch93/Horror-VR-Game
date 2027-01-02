// The words and plain screens of the game, built here so the page itself stays as it is: the title, the line under the view that
// says what the hand can do, the black of a catch, the dark of a hiding spot, and the closing words at dawn.
// Nothing here is made in capture mode.
import { WORDS, isKeys } from './input.js';
import { coverStatus, DISPATCH_BREAK, faultLabel, FLASHLIGHT } from './directions.js';

// The private loader shows the same briefing while the game starts.
export const firstShift = {
  objective: 'Fix three faults and survive until 6 AM.',
  briefing: 'Check your tablet for alarms. Follow the amber signs to each repair. Run or hide when the exhibits wake.',
};

// Both the browser and the board in VR read this snapshot. Use only the
// completed attempt, never a previous catch or the next alarm schedule.
export function nightReport(number, session, creatures) {
  const { result } = session.night, total = session.cfg.jobs.count;
  const fixed = `${result.jobsFixed} of ${total} faults fixed`;
  if (result.reason === 'caught') {
    const hunter = creatures.find(c => c.id === result.caughtBy);
    const room = session.catchRoom;
    if (room) return `Night ${number} · ${session.clock} · ${room}\n${hunter.name} caught you · ${fixed}`;
    return `Night ${number}: ${hunter.name} caught you at ${session.clock}, with ${fixed}.`;
  }
  if (result.win) {
    const { chases, closeCalls, hides } = result;
    const rows = [`Night ${number} · 6 AM · You survived`, fixed];
    // A missing counter in an older result isn't a zero. A chase can
    // also be a close call, so never add those two counts together.
    const counted = n => Number.isSafeInteger(n) && n >= 0;
    const tally = (n, label) => `${n} ${label}${n === 1 ? '' : 's'}`;
    const events = [];
    if (Array.isArray(chases) && chases.length === creatures.length && [...chases].every(counted))
      events.push(tally(chases.reduce((sum, n) => sum + n, 0), 'chase'));
    if (counted(closeCalls)) events.push(tally(closeCalls, 'close call'));
    if (counted(hides)) events.push(hides === 0 ? 'You never hid' : hides === 1 ? 'You hid once' : `You hid ${hides} times`);
    if (events.length) rows.push(events.join(' · '));
    return rows.join('\n');
  }
  const missed = result.faultsAtEnd.map(code => {
    const job = session.body.jobs.find(j => j.code === code);
    const work = session.night.jobs?.find(j => j.code === code);
    return `${session.roomName(job)} — ${faultLabel(job, work, session.body.handStageEnd)}`;
  });
  const label = missed.length === 1 ? ' Missed repair:' : missed.length ? ' Missed repairs:' : '';
  return [`Night ${number} · 6 AM · Doors still chained`, fixed + '.' + label, ...missed].join('\n');
}

const SEEN_ENTERING = 'It saw you getting in.\nTurn a corner before you hide.';

// A witnessed entry or a light inside cover takes precedence over
// what started an earlier chase in the open.
// Only the observation is history. The controls belong to the next try.
function lampTip(atCatch, key) {
  const controls = `In play: ${key} for tablet · ${FLASHLIGHT[key]} for beam`;
  if (!atCatch) return `The Lamplighter tracks light.\n${controls}`;
  const { flashlight, tablet, cover, leftCover } = atCatch;
  if (cover === 'entering' || cover === 'sight') return SEEN_ENTERING;
  const run = key === 'Tab' ? 'Hold Shift as you run around the corner.'
    : 'Keep the left stick tilted through the turn.';
  if (leftCover === 'sight') return 'It saw you getting in.\n' + run;
  const light = cover ?? leftCover;
  if (light === 'flashlight' || light === 'tablet' || light === 'both') {
    const clue = light === 'both' ? 'Your flashlight and tablet gave you away.'
      : `Your ${light} gave away your hiding spot.`;
    const action = leftCover ? run : 'Keep the beam off and the tablet closed.';
    return `${clue}\n${action}\n${controls}`;
  }
  if (atCatch.roomLights)
    return 'The room lights gave you away.\nThey hold the Statue, not the Lamplighter.\nRun around a corner before you hide.';
  if (flashlight && tablet)
    return `Your flashlight and tablet were both lit.\nSwitch off the beam and close the tablet.\n${controls}`;
  if (flashlight)
    return `Your flashlight was on. The tablet was closed.\nSwitch off the beam before it spots you.\n${controls}`;
  if (tablet)
    return `Your flashlight was off. The tablet was lit.\nClose the tablet to hide its glow.\n${controls}`;
  return `Your flashlight and tablet were off.\nStay out of the Lamplighter’s glow.\n${controls}`;
}

// Describe only the last sound the Listener picked out from the guard.
// A dropped distraction can draw it away without giving away the guard.
function listenerTip(atCatch, key) {
  const { heard, object } = atCatch ?? {};
  const keyboard = key === 'Tab';
  if (object) {
    const pass = keyboard ? 'Release Shift. Hold Z to sneak past.'
      : 'Center the left stick. Tilt it halfway to sneak past.';
    return 'It heard the ' + object.toLowerCase() + '.\n' + pass;
  }
  switch (heard) {
    case 'sneak': return 'It heard even your quiet steps.\nStand still and let it pass.';
    case 'hide': return 'It heard you slip into hiding.\nTake cover before it gets close.';
    case 'switch': return 'It heard the switch click.\nWait for it to pass before switching lights.';
    case 'door': return 'It heard the fire doors bang.\nLet it pass before you push through.';
    case 'J4': return 'It heard the pipe valve turn.\nLet it pass before you start the repair.';
    case 'J5': return 'It heard the roller door motor.\nLet it pass before you press the button.';
  }
  const clue = heard === 'run' ? 'It heard you running.'
    : heard === 'walk' ? 'It heard you walking.' : 'The Listener follows noise.';
  const retreat = keyboard ? 'Release Shift. Hold Z + S to sneak back.'
    : 'Center the left stick. Tilt halfway back to sneak.';
  return clue + '\n' + retreat;
}

// The flashlight can be switched on in hiding, but it can't freeze the
// Statue from there. In the open, a catch means no light held it.
function statueTip(atCatch, key) {
  const { flashlight, cover, sawExit } = atCatch ?? {};
  if (cover === 'entering' || cover === 'sight') return SEEN_ENTERING;
  if (cover === 'search')
    return 'It found you while searching.\nMove farther away or try a locker.';
  if (sawExit)
    return 'It saw you leave cover.\nWait until “Stay hidden” clears.';
  if (flashlight === false)
    return `Your flashlight was off.\nAim at its chest to freeze it.\nIn play: ${FLASHLIGHT[key]} toggles the flashlight.`;
  if (flashlight === true) {
    const retreat = key === 'Tab' ? 'Hold S to back away.' : 'Pull the left stick back.';
    return 'Your beam was on but didn’t hold it.\nAim at its chest. ' + retreat;
  }
  return 'Use your beam or a wall switch to freeze the Statue. Give it room as you pass.';
}

// Use the actual result, not the wording of the report. A new start or a
// successful dawn must not repeat advice from an earlier loss.
export function retryTip(report, key = 'Tab') {
  if (!report || report.win) return '';
  if (report.reason !== 'caught') return `In play: ${key} for tablet · Follow the amber signs`;
  if (report.caughtBy === 'lamp') return lampTip(report.atCatch, key);
  if (report.caughtBy === 'listener') return listenerTip(report.atCatch, key);
  if (report.caughtBy === 'statue') return statueTip(report.atCatch, key);
  return '';
}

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
  const hideLook = (kind, physical) => {
    const V = (hideView.byKind && hideView.views?.[kind]) || hideView, [b0, b1, b2, b3] = V.band, dim = `rgba(0,0,0,${V.dim})`;
    const g = physical ? 'transparent' : `linear-gradient(${V.upright ? 'to right,' : ''}#000 0,#000 ${b0}%,${dim} ${b1}%,${dim} ${b2}%,#000 ${b3}%,#000 100%)`;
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
  let saidMid = null, tabletTop = null, saidIs = 'null 22', notice = null, byDesk = false, deskHigh = false;
  let departure = null;
  const placeSaid = () => {
    const mid = saidMid ?? (deskHigh ? 14 : null);
    const home = mid === null && tabletTop !== null ? Math.max(22, +(100 - tabletTop + OVER).toFixed(2)) : 22, key = mid + ' ' + home;
    if (key !== saidIs) { saidIs = key; lineAt(said, mid, home); }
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
  const words = el('div', GROUND.replace('display:none', 'display:block') + ';bottom:6%;font-size:clamp(15px,3.2vh,26px);opacity:0');
  const dot = el('div', 'position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:2px;background:rgba(216,210,196,.55);opacity:0');
  // Hide the live instructions on pause, but keep the opening of a
  // hiding spot exactly as narrow as it was in the last game picture.
  dot.className = said.className = prompt.className = 'play-cue';
  // Enter and Space activate a focused button. R can also retry after
  // Escape returns focus to a closed Controls or Settings disclosure.
  // The headset reads the same objective and live input labels from text().
  const title = el('main', 'display:none'); title.id = 'night-title';
  title.className = 'shift-shell';
  const part = (tag, css, text) => { const e = el(tag, '', text); e.className = css; return e; };
  const still = part('img', 'museum-still');
  still.alt = ''; still.src = './court.jpg';
  const header = part('header', 'shift-header');
  header.append(part('div', 'museum-mark', 'Museum Security'), part('div', 'shift-time', 'Midnight – 6 AM'));
  const menu = part('div', 'shift-menu');
  const name = part('h1', 'shift-name');
  const [main, ...rest] = projectName.split(' ');
  name.append(part('span', 'main-name', main), part('span', 'sub-name', rest.join(' ')));
  name.setAttribute?.('aria-label', projectName);
  const last = part('p', 'shift-report');
  const { objective, briefing } = firstShift;
  const goal = part('p', 'shift-goal', objective);
  const brief = part('p', 'shift-brief', briefing);
  const set = (e, text) => { if (e.textContent !== text) e.textContent = text; };
  let tip = '', lastReport = null;
  const actions = part('div', 'shift-actions');
  const vrSlot = part('div', 'vr-slot');
  const tab = part('button', 'vr-tab', 'Open game in new tab'); tab.id = 'open-vr-tab';
  const retry = part('button', 'retry-flat', 'Retry night'); retry.id = 'retry-night';
  const play = part('button', 'play-flat', 'Play on desktop'); play.id = 'play-desktop';
  const hint = part('p', 'shift-hint'); hint.setAttribute?.('role', 'status');
  actions.append(vrSlot, retry, play);
  const options = part('div', 'shift-options');
  const controls = part('button', 'option controls', 'Controls'); controls.id = 'controls-line';
  const setLine = part('button', 'option settings', 'Settings'); setLine.id = 'settings-line';
  const setList = part('div', 'shift-panel'); setList.id = 'settings-list';
  const help = part('div', 'shift-panel'); help.id = 'controls-list';
  controls.setAttribute?.('aria-controls', help.id);
  setLine.setAttribute?.('aria-controls', setList.id);
  options.append(controls);
  if (settings) options.append(setLine);
  menu.append(name, last, goal, brief, actions, hint, options, help, setList);
  title.append(still, header, menu);
  root.append(hide, dot, said, prompt, black, words, title);
  document.body.append(root);

  // Use the title's setting and step size on pause, including after leaving VR.
  // Change the readout in place so another key press stays on the same button.
  function optionRow(r, inPause = false) {
    const row = part('div', 'option-row'), label = part('span', '', r.words);
    const steps = part('div', 'step-buttons');
    label.setAttribute?.('aria-live', 'polite');
    label.setAttribute?.('aria-atomic', 'true');
    function refreshVolume() {
      const { loud } = settings.get();
      set(label, settings.volume().words);
      label.style.setProperty('--volume', loud * 100 + '%');
      // Keep focus at either limit, even if the player muted with Enter.
      less.setAttribute('aria-disabled', String(loud === 0));
      more.setAttribute('aria-disabled', String(loud === 1));
    }
    function step(text, dir) {
      const b = part('button', '', text);
      b.dataset.row = r.name; b.dataset.dir = dir;
      b.setAttribute?.('aria-label', r.words.split(':')[0] + ': ' + text);
      b.addEventListener('click', () => {
        settings.step(r.name, dir);
        if (inPause) refreshVolume();
        else set(label, settings.rows().find(v => v.name === r.name).words);
      });
      return b;
    }
    const less = r.less && step(r.less, -1), more = step(r.more, 1);
    if (less) steps.append(less);
    steps.append(more);
    row.append(label, steps);
    if (inPause) { row.id = 'pause-volume'; refreshVolume(); }
    return row;
  }

  // This is not the title or a report. Keep the shift and its HUD intact
  // underneath, with no path from a title key to a new night. Only a
  // headset interruption needs the WebXR button in the dialog.
  let intermission = null, guide = null;
  const pauseShift = (info, enter, desktop) => {
    if (intermission) return;
    const dialog = part('dialog', 'shift-shell'); dialog.id = 'shift-pause';
    if (enter) dialog.dataset.vr = 'ready';
    dialog.setAttribute('aria-labelledby', 'pause-name');
    dialog.setAttribute('aria-describedby', 'pause-place pause-progress pause-hint');
    // Repeated Escape can send a non-cancelable close request. Only a
    // deliberate resume can remove the pause menu, including on VR exit.
    dialog.setAttribute('closedby', 'none');
    dialog.addEventListener('cancel', e => e.preventDefault());
    dialog.addEventListener('keydown', e => {
      if (e.code === 'Escape' || (e.repeat && (e.code === 'Enter' || e.code === 'Space'))) e.preventDefault();
    });
    const top = header.cloneNode(true);
    top.querySelector('.shift-time').textContent = info.clock;
    const column = part('div', 'shift-menu');
    const heading = part('h1', 'shift-name'); heading.id = 'pause-name';
    heading.append(part('span', 'main-name', 'Shift paused'), part('span', 'sub-name', 'Night ' + info.night));
    const place = part('p', 'shift-goal', [info.room, info.cover].filter(Boolean).join(' · '));
    place.id = 'pause-place';
    const progress = part('p', 'shift-brief', info.fixed + ' of ' + info.total + ' repairs complete.' + (info.objective ? ' ' + info.objective : ''));
    progress.id = 'pause-progress';
    const action = (label, text) => {
      const line = part('span', 'pause-action');
      if (label) line.append(part('strong', '', label + ': '));
      line.append(text);
      progress.append(line);
    };
    if (info.handAction && info.handAction === info.keyAction) action('', info.handAction);
    else {
      if (info.handAction) action('VR', info.handAction);
      if (info.keyAction) action(enter ? 'Desktop' : '', info.keyAction);
    }
    const choices = part('div', 'shift-actions');
    const flat = part('button', 'play-flat', enter ? 'Continue on desktop' : 'Resume shift'); flat.id = 'resume-desktop';
    flat.addEventListener('click', () => { if (!flat.disabled) desktop(); });
    const status = part('p', 'shift-hint'); status.id = 'pause-hint';
    status.setAttribute('role', 'status');
    if (enter) {
      const slot = part('div', 'vr-slot');
      slot.append(enter);
      choices.append(slot);
    } else {
      flat.setAttribute('aria-keyshortcuts', 'P');
      status.textContent = 'The clock and hunters have stopped. Press P to resume.';
    }
    choices.append(flat);
    column.append(heading, place, progress, choices, status);
    if (settings) column.append(optionRow(settings.volume(), true));
    if (!enter) {
      // Unlike Tab in the museum, looking up a key here is safe.
      const options = part('div', 'shift-options');
      const controls = part('button', 'option controls', 'Controls');
      const list = part('div', 'shift-panel', input.help.join('\n'));
      list.id = 'pause-controls';
      const expand = open => {
        controls.setAttribute('aria-expanded', String(open));
        list.hidden = !open;
        if (open) list.scrollIntoView({ block: 'nearest' });
      };
      controls.setAttribute('aria-controls', list.id);
      expand(false);
      controls.addEventListener('click', () => expand(list.hidden));
      dialog.addEventListener('keydown', e => {
        if (e.code === 'Escape' && !list.hidden) { expand(false); controls.focus(); }
      });
      options.append(controls);
      column.append(options, list);
    }
    // The desktop canvas already holds the player's last view. Only
    // leaving immersive VR tears down that view along with the eyes.
    if (enter) dialog.append(still.cloneNode());
    dialog.append(top, column);
    root.append(dialog);
    intermission = { dialog, flat, status, info, enter };
    dialog.showModal();
  };
  const closePause = () => {
    if (!intermission) return;
    intermission.dialog.close();
    intermission.dialog.remove();
    intermission = null;
  };

  let onStart = null, onRetry = null, setOpen = false, helpOpen = false, setFor = true;
  let input = WORDS.keys, vr = 'unknown', titleKeys = null;
  let headsetWords = null, launchTab = null;
  const flat = () => setFor && !play.disabled;
  // A key from a headset permission sheet must not start desktop play.
  const shortcut = () => !headsetWords && vr !== 'failed' && flat() && !helpOpen && !setOpen;
  const helpLines = () => setFor && headsetWords ? headsetWords.browserHelp : input.help;
  const setDraw = () => {
    // The player can swap hands, enter or leave VR on the same report.
    tip = retryTip(lastReport, input.tabletKey);
    set(brief, tip || (onRetry ? 'Retry with the same alarms or start a new night.' : briefing));
    controls.textContent = headsetWords ? 'VR controls' : 'Controls';
    // Sound applies to VR too, but private preview preferences don't
    // cross tabs. Offer it by name where the headset can actually start.
    setLine.textContent = !headsetWords ? 'Settings' : vr === 'tab' ? 'Desktop settings' : 'Sound & mouse';
    help.textContent = helpLines().join('\n');
    for (const [button, keys] of [[play, 'Enter Space'], [retry, 'R']]) {
      if (shortcut() && (button !== retry || onRetry)) button.setAttribute?.('aria-keyshortcuts', keys);
      else button.removeAttribute?.('aria-keyshortcuts');
    }
    const expanded = (button, panel, open) => {
      button.setAttribute?.('aria-expanded', String(open));
      panel.style.display = open ? 'block' : 'none';
    };
    expanded(controls, help, helpOpen);
    expanded(setLine, setList, settings && setFor && setOpen);
    setLine.style.display = setFor ? '' : 'none';
    if (!settings || !setOpen || !setFor) return;
    setList.replaceChildren(...settings.rows().map(r => optionRow(r)));
  };
  const toggle = (isHelp) => {
    helpOpen = isHelp && !helpOpen; setOpen = !isHelp && !setOpen;
    setDraw();
    if (helpOpen || setOpen) (helpOpen ? help : setList).scrollIntoView?.({block:'nearest'});
  };
  controls.addEventListener('click', () => toggle(true));
  setLine.addEventListener('click', () => toggle(false));
  title.addEventListener('keydown', (e) => {
    if (e.code !== 'Escape' || !(helpOpen || setOpen)) return;
    const focus = helpOpen ? controls : setLine;
    helpOpen = setOpen = false; setDraw(); focus.focus();
  });
  const source = (w) => {
    input = w; setFor = isKeys(w); titleKeys = null;
    if (!setFor) setOpen = helpOpen = false;
    setDraw();
  };
  const vrStatus = (state, message = '', { headset = null, openTab = null } = {}) => {
    vr = state;
    headsetWords = headset;
    launchTab = openTab;
    if (!openTab) tab.remove?.();
    else if (state === 'tab') vrSlot.append(tab);
    else hint.after(tab); // A failed request can also be retried here.
    title.dataset.vr = state;
    retry.disabled = play.disabled = state === 'pending' || state === 'live';
    hint.textContent = message;
    if (intermission?.enter) {
      const { dialog, flat, status } = intermission;
      dialog.dataset.vr = state;
      flat.disabled = play.disabled;
      status.textContent = state === 'ready' ? 'The clock and hunters have stopped. Keep this tab open.' :
        state === 'failed' ? 'Still paused. Check VR permissions and try again.' : message;
    }
    if (state === 'live') setOpen = helpOpen = false;
    setDraw();
  };
  source(WORDS.keys);
  // A key held during loading or an ending must not skip the next title.
  let on = false, clear = 0, armed = false;
  const down = new Set();
  const covered = () => {
    const r = title.getBoundingClientRect(), x0 = Math.max(r.left, 0), y0 = Math.max(r.top, 0), x1 = Math.min(r.right, innerWidth), y1 = Math.min(r.bottom, innerHeight);
    if (x1 - x0 < 3 || y1 - y0 < 3) return false;              // no box to lie over
    return [[0.5, 0.5], [0, 0], [1, 0], [0, 1], [1, 1]].every(([u, v]) => { const e = document.elementFromPoint(x0 + 1 + u * (x1 - x0 - 2), y0 + 1 + v * (y1 - y0 - 2)); return !!e && !root.contains(e); });
  };
  const up = () => title.style.display !== 'none';
  tab.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.isTrusted && on && up() && flat() && launchTab && !covered()) hint.textContent = launchTab();
  });
  play.addEventListener('click', () => { if (on && up() && flat() && !covered()) onStart?.(); });
  retry.addEventListener('click', () => { if (on && up() && flat() && !covered()) onRetry?.(); });
  const startKey = (e) => e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyR';
  addEventListener('keydown', (e) => {
    if (!startKey(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    const fresh = !e.repeat && !down.has(e.code);
    down.add(e.code);
    const action = e.code === 'KeyR' ? onRetry : onStart;
    if (!up() || !action || e.defaultPrevented) return;
    if (!fresh) { e.preventDefault(); return; }
    const onOption = e.code === 'KeyR' && (e.target === controls || e.target === setLine);
    if (!onOption && e.target !== document.body && e.target !== document.documentElement && e.target !== window) return;
    if (on && armed && shortcut() && !covered()) {
      e.preventDefault(); action();
    }
  });
  addEventListener('keyup', (e) => { down.delete(e.code); });
  addEventListener('blur', () => { down.clear(); });           // a key let go while the page was not listening is not held against the next press
  return {
    root, source, vrSlot, vrStatus, pauseShift, closePause,
    get paused() { return !!intermission || !!guide; },
    get guide() { return guide; },
    vrGuide(info, turn) {
      guide = info ? { ...info, state: 'vr', volume: settings?.get().loud, ...input.guide(turn, settings?.volume()) } : null;
    },
    get desktopPaused() { return !!intermission && !intermission.enter; },
    vrTitle(keys) { titleKeys = keys; },
    // for tests and for whoever opens the list without a click: settingsOpen(true | false); answers whether it is open now
    settingsOpen(on) { if (settings && setFor && on !== undefined) { helpOpen = false; setOpen = !!on; setDraw(); } return !!settings && setFor && setOpen; },
    title(line, fn, report, again = null) {
      onStart = fn; onRetry = again; lastReport = report; setOpen = helpOpen = false; setDraw();
      title.dataset.report = again ? 'yes' : 'no';
      retry.style.display = again ? '' : 'none';
      set(play, again ? 'New night' : 'Play on desktop');
      set(last, line ?? '');
      title.style.display = 'flex'; title.scrollTop = 0;
      show(prompt, ''); show(said, ''); notice = departure = null;
      words.style.opacity = 0; hide.style.opacity = 0; dot.style.opacity = 0;
    },
    night() {
      if (launchTab) vrStatus(vr === 'tab' ? 'unsupported' : 'ready', '', { headset: headsetWords });
      titleKeys = null; title.style.display = 'none'; black.style.opacity = 0; dot.style.opacity = 1; clear = 0; armed = false;
    },
    // R421: the page's loop is on; and one picture of the title is being drawn (see above)
    open() { on = true; },
    pictured() { if (armed || !on || !up()) return; clear = covered() ? 0 : clear + 1; if (clear >= 2) armed = true; },
    get titleUp() { return title.style.display !== 'none'; },
    prompt(text, plan = null) {
      departure = plan;
      if (plan) text = plan.heading + ' · ' + plan.turn + DISPATCH_BREAK + plan.exit;
      if (prompt.textContent !== text) prompt.style.color = coverStatus(text)?.danger ? '#ffce80' : '';
      show(prompt, text);
    },
    say(text, info = null, desk = false, pitch = 0) {
      // Keep each key with its action on narrow screens. Preserve the
      // original textContent for VR and rebuild only when the cue changes.
      if (info?.clockIn && text && text !== said.textContent) {
        const [heading, cameras, pause] = text.split(DISPATCH_BREAK);
        if (pause) said.replaceChildren(part('span', 'clock-label', heading),
          part('span', 'clock-sep', DISPATCH_BREAK), part('span', 'clock-key', cameras),
          part('span', 'clock-sep', DISPATCH_BREAK), part('span', 'clock-key', pause));
      }
      notice = text ? info : null;
      byDesk = desk;
      const high = desk && pitch > (deskHigh ? -0.7 : -0.6);
      if (high !== deskHigh) { deskHigh = high; placeSaid(); }
      show(said, text);
    },
    clearOf(top) { const t = Number.isFinite(top) ? top : null; if (t !== tabletTop) { tabletTop = t; placeSaid(); } },
    black(k) { black.style.opacity = k; }, dot(k) { dot.style.opacity = k; }, hidden(k, kind, physical = false) { lines(k, hideLook(kind, physical)); hide.style.opacity = k; },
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
      const report = up && !!onRetry;
      const keys = up && !setFor ? titleKeys : null;
      const startCue = (report ? input.nextCues : input.startCues)?.[keys?.start];
      const retryCue = input.retryCues?.[keys?.retry];
      return { title: up, name: projectName, last: last.textContent, tip: up ? tip : '',
        pause: intermission ? { ...intermission.info, state: intermission.enter ? vr : 'desktop',
          volume: settings?.get().loud, hint: intermission.status.textContent } : guide,
        vrEntry: up && setFor ? { state: vr, hint: hint.textContent, tab: launchTab ? tab.textContent : null } : null,
        start: setFor ? play.textContent : startCue ?? (report ? input.next : input.start),
        retry: report ? (setFor ? retry.textContent : retryCue ?? input.retry) : '',
        help: report && input.settings ? [input.settings] : [objective, ...helpLines()], helpOpen, prompt: prompt.textContent, said: said.textContent,
        repair: notice?.repair ?? null, routeCue: !!notice?.route, coverCue: notice?.cover ?? null, hunterCue: !!notice?.hunter, byDesk,
        clockIn: !!notice?.clockIn, dawnCue: !!notice?.dawnCue, offPlate: notice?.offPlate ?? null, departure,
        words: closing ? words.textContent : '', closing, black: Number(black.style.opacity), hidden: Number(hide.style.opacity), dot: Number(dot.style.opacity),
        promptAt: span(prompt), saidAt: span(said), starts: { click: up && on && flat(), key: up && on && armed && shortcut() }, settings: settings && setFor ? { line: setLine.textContent, open: setOpen, rows: settings.rows() } : null };
    },
  };
}
