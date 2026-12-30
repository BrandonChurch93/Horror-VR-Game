// Settings on the browser title. The volume row also works on both pause screens.
//   mouse   how fast the mouse turns the view, as a share of the speed the game has always had (1: as it was)
//   swap    look up and down swapped (false: as it was)
//   loud    the loudness of the whole game, 0 to 1 (1: as it was)
// The first values are the game as it was, so nothing changes for a player who never opens the list. The three are kept in the
// browser under one key. No row changes a rule of the night: the first two change what the player's own mouse does, the third how
// loud the sound is. Capture mode never builds the game, and so never reads this; a page on the Film setting and a scripted player
// are given no settings at all (game.js). The numbers of the rows (first values, steps, ends) are config/rules.json, stage.settings.
export const SETTINGS_KEY = 'horror-vr-game.settings';

const round = (v) => Math.round(v * 1000) / 1000;
// table: config/rules.json, stage.settings. store: the browser's localStorage, or anything with getItem and setItem (null: nothing is kept)
export function makeSettings(table, store = null) {
  const first = { mouse: table.mouse.first, swap: false, loud: table.loud.first };
  const ends = { mouse: [table.mouse.least, table.mouse.most], loud: [0, 1] };
  const fit = (name, v) => (name === 'swap' ? v === true : Number.isFinite(v) ? round(Math.min(ends[name][1], Math.max(ends[name][0], v))) : first[name]);
  const now = { ...first }, heard = [];
  try { const kept = JSON.parse(store?.getItem(SETTINGS_KEY) ?? 'null'); if (kept && typeof kept === 'object') for (const k of Object.keys(first)) if (k in kept) now[k] = fit(k, kept[k]); } catch { /* nothing kept, or not ours: the first values */ }
  const keep = () => { try { store?.setItem(SETTINGS_KEY, JSON.stringify(now)); } catch { /* a browser that keeps nothing: the values hold for this page */ } };
  const loudness = () => `${Math.round(now.loud / table.loud.step)} of ${Math.round(1 / table.loud.step)}`;
  const volume = () => ({ name: 'loud', words: 'Volume: ' + (now.loud ? loudness() : 'Muted'), less: 'quieter', more: 'louder' });
  function set(name, v) {
    if (!(name in first)) return false;
    const to = fit(name, v); if (to === now[name]) return true;
    now[name] = to; keep(); for (const fn of heard) fn(name, to);
    return true;
  }
  return {
    get: () => ({ ...now }), first: () => ({ ...first }), set, volume,
    // one step of a row: dir -1 (slower, quieter) or 1 (faster, louder); for `swap` any step swaps
    step: (name, dir) => set(name, name === 'swap' ? !now.swap : now[name] + dir * table[name].step),
    // fn(name, value) at every change
    onChange(fn) { heard.push(fn); },
    // the rows as the title shows them: [{ name, words, less, more }]; less and more are the words of the two steps (one for swap)
    // A row with steps says which step it stands at, counted from 1 (mouse) or from 0, silent (loudness), and how many there are.
    rows: () => [
      { name: 'mouse', words: `Mouse speed: ${Math.round(now.mouse / table.mouse.step)} of ${Math.round(table.mouse.most / table.mouse.step)}`, less: 'slower', more: 'faster' },
      { name: 'swap', words: `Look up and down: ${now.swap ? 'swapped' : 'as usual'}`, less: null, more: 'swap' },
      { ...volume(), words: 'Loudness: ' + loudness() },
    ],
  };
}
