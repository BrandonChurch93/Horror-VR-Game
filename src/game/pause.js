import { DAWN_GOAL, GETTING_OUT, faultLocation, shiftLog, turnText } from './directions.js';
import { atEdgeOf, coverPrompt, wordsOf, WORDS } from './input.js';
import { pauseAlarm, pausedRepair } from './repair-guide.js';

// Pause reads the last picture, not a fresh tick of the night. On VR
// exit the player can resume with either controller or keyboard.
export function pauseInfo(session, view, warning, hands, inHeadset = false) {
  const { clock, fixed, total, left } = shiftLog(session);
  const { night, route } = view, { body } = session, b = body.state;
  const cover = b.phase === 'hidden' ? body.hides[b.hidden] : null;
  const cue = view.tablet ? view.tabletWords?.coverCue : view.coverCue;
  const alarm = !warning && pauseAlarm(session.night, b, left);
  const job = alarm && body.jobs.find(j => j.code === alarm.code);
  let objective, action, desktop;
  if (warning) {
    ({ objective, action, desktop } = warning);
  } else if (job) {
    const vr = hands ? wordsOf(hands) : null;
    const stageEnd = hands?.handStageEnd ?? body.handStageEnd;
    const repair = pausedRepair(job, alarm, vr, stageEnd, b.crouch);
    objective = faultLocation(session, job.code, stageEnd) + '. ' + repair.time;
    if (b.phase === 'free') {
      if (session.night.jobs[session.night.P.fixing] === alarm || b.focus?.o === job) {
        action = (b.focus?.o === job && b.focus.approach) || repair.vr;
        desktop = repair.desktop;
      } else if (route?.code === job.code && route.turn && route.next) {
        action = desktop = route.bend?.cue ?? turnText(route.turn) + ': ' + route.next;
      }
    }
  } else if (b.coverRequest && route?.cover && route.cover.code === cue) {
    // Only repeat a requested turn the player could actually see.
    objective = 'Cover: ' + route.cover.name;
    action = desktop = route.cover.turn;
  } else {
    objective = fixed === total ? DAWN_GOAL + '.'
      : b.exitQueued ? 'No active alarms.'
      : cover ? 'No active alarms. Wait for the next one.'
      : inHeadset ? 'Watch the tablet for alarms.' : 'No active alarms.';
  }
  // A repair and a confirmed discovery both need the real way out.
  // A nearby patrol alone still calls for staying put.
  if (b.exitQueued) {
    action = desktop = GETTING_OUT;
  } else if (cover && (job || warning?.exit)) {
    const full = b.holding >= 0;
    if (hands) action = coverPrompt(wordsOf(hands), atEdgeOf(hands), cover, true, full);
    desktop = coverPrompt(WORDS.keys, null, cover, true, full);
  }
  return { night, clock, fixed, total, objective, handAction: hands ? action : undefined,
    keyAction: inHeadset ? undefined : desktop, room: route?.here ?? session.roomName(session.state().player),
    cover: cover?.name ?? null };
}
