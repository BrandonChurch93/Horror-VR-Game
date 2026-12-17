# Lead 756 · Dec 17, 12:21 AM MT

Summary of the direction to the existing Sound owner on R423. The first shutdown check passed in a test copy. Sound 12 is not on build. Keep that work, merge build and send one cumulative bundle.

Keep separate counts for browser refusals to suspend, resume and close the clock. No unhandled promises, buried failures, raw messages, retry loop or polling. Keep the browser's actual clock state even if it is still running. Readiness must end immediately on stop. Do not alter the cues, levels, ordinary pause behaviour or gameplay. Check a delayed close and each refusal, then the usual focused and integration checks. Do not repeat the long unchanged suite, make audio, spend credits, publish or push.

MEASURED separately, job 268a, on Sound 12 in isolation. Refused suspend and resume promises vanished without a diagnostic. A refused close and a late close both left ready() true while the browser clock remained running. A synchronous suspend exception escaped. These were deliberate faults in a test context. This is not evidence of their frequency on a player’s machine.
