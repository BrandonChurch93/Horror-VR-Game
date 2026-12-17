# Lead 867 · Dec 17, 2026 · A separate held-trigger control

Follow-up to 866 for the VR builder only, no queue change. Keep trigger behaviour distinct from the grip.

MEASURED in the same emulator, trial a54876a4. With no controller loss the held trigger arrives at H16 at 33 and correctly leaves the guard outside through 51. Trigger up at 52, down at 53: near the handle and no signal, still outside at 153. In contrast, with the controller missing 28–32 but no earlier press, the first press at 53 gives one signal and the guard is hidden at 153. Account for a one-step opening and any queued use. The lead checks the two-step case.

No change authorized to timing or a legitimate use.
