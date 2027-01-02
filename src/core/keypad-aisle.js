// Metres. From Service, cross in front of the knight, pass between the
// horse and the cannon, then turn toward the motion sensor on the wall.
export const KEYPAD_AISLE = { knight: 8.5, crossing: 18, gap: 5.9, panel: 23.3 };

// Return branch, in metres. The stripe runs between the standing suits
// and the cannon, then bends across the open floor in front of H11.
export const SENTRY_AISLE = { x: 1.9, bend: 15.1, end: .9, radius: .5 };

// From H11 to Great Hall. Both bends lie on the same 45° line through
// the keypad stripe's first curve and the gap east of the horse.
const diagonal = KEYPAD_AISLE.crossing - KEYPAD_AISLE.knight;
export const HALL_AISLE = { swords: 6.25, near: 6.25 + diagonal, far: 21.5 - diagonal, arch: 21.5 };
