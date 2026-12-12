// The kept takes: every .wav that lies in src/audio/kept/, by the name of its cue (`hour.chime.wav` takes the place of
// the stand-in `hour.chime`). The list is made when the site is built or served, from the files that are there: a file
// put into the folder is in the game, with no other change; with no file there the list is empty and nothing is read.
// The files are the game's own, served with it like its pictures: nothing comes from outside.
const found = import.meta.glob('./kept/*.wav', { query: '?url', import: 'default', eager: true });
export const KEPT = Object.fromEntries(Object.entries(found).map(([file, url]) => [file.slice('./kept/'.length, -'.wav'.length), url]));
