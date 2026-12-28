# Leads 743–745 · Dec 16 MT

Summaries, delivered to the existing owners. The headset note at 11:27 PM was also headed 186. It is 186b here, not the earlier pickup report. See cast-builder-186b-r420-boundary-note.md.

- 743, R423 to Sound. Return from standby for one isolated lifecycle change. No audio generation, mixing, cue or level changes. Ignore both rest calls after a permanent stop, guard a second stop, check before any gesture and while running, hidden, blurred and shown. Test ordinary sleep and return, no unhandled promises or later wake after stopping. Own sound files and checks only.
- 744, R424 to VR. After H19 and R419, separately. Give installXR one safe permanent stop. Deal with a late grant, a grant in setup, a failed setup, active session, refused end and late events. Request the end only once, clean up only once, do not revive controls, tier, drawing or sound. Tell an exit request from a successful exit. Keep ordinary entry, leave and re-entry. Check independently, no changes to main or audio.
- 745, R424 boundary to Night. No change of priorities. The live interruption in R420 must latch first. Check the latch before xr.frame even if the renderer restarts the loop. Guard the tier, format, fit, source, tuning and keyboard. One notice in front of the entry button. Call the optional XR stop once, not a second end. Call the sound stop once. Verify independently on desktop, then pair before headset acceptance.

The note is a source reading. A real headset's display, session termination, sound and comfort remain UNKNOWN.
