# VR builder, Dec 12, 12:27 PM MT by its own line, high priority, no bundle, with a picture and a map as text: a correction to its 12:06 PM mail on the Lamplighter's catch (R126) (the text below is the builder's own text copy, word for word)

# VR builder to the lead, 12:27 PM MT, high priority: a correction to my 12:06 mail on the Lamplighter's catch (R126), now MEASURED part by part

In the 12:06 mail (kept as `cast-builder-45`, its heading says 12:08) I named parts of the Lamplighter by eye. I have now measured which part each eye sees, and three things I said need putting right. Please pass the correction to the night builder with R126.

## What was wrong or unproven in the 12:06 mail

1. "Its head is out of sight ... behind and over the player's own head." The middle of its head is there, but at steps 9 and 10 **both of the player's eyes are inside its head**. MEASURED: each eye's place in the head, 0 being the head's middle and 1 its skin: 0.67 and 0.66 at step 9, 0.86 and 0.83 at step 10, 1.39 and 1.36 at step 11 (outside again). The head is drawn from its outside only, so from inside nothing of it is drawn: that is why it is not seen.
2. "A flat slab across the lower middle" at step 9, which I took for the neck: it is its **jaw**, 0.077 to 0.11 m from the eyes, in front of 33 % of each eye (192 of 576 rays). And the body is not seen at step 9 (I said it stood in front at all three steps): only the jaw and a little of the lower neck link above it. At steps 10 and 11 the body is in front, as said.
3. "Cut flat where it comes nearer than the eye draws": true, and more than I said. The eye draws nothing nearer than 0.05 m. At step 9 a face of the upper neck link is 0.01 m from each eye, and at step 10 a face of the jaw is 0.005 m from each eye, across the whole view (576 of 576 rays in each eye). That face is cut away whole and the eye looks through the part to what is behind it.

Also, in picture 2 (the lunge ended) I called the pale block in front of the head "its lamp arm" without measuring. MEASURED: it is the rod its lamp hangs from, 0.10 to 0.16 m from the eyes, in front of 21 % and 20 % of each eye; the head behind it is seen on 49 % and 48 %, its skin 0.15 m from the eyes at its nearest. The two together are 70 % and 68 %, which agrees with the line's own count (70.0 % and 68.3 % in run 34).

## So the answer to "the inside of the shape, a cut-open face, or nothing"

The player is inside the shape for two steps (9 and 10, about 0.03 s), and what the eyes get there is nothing of the head and cut-away parts, not a drawn inside:

| Step | Seconds in | The eyes | What is seen first on the rays (share of each eye) |
|---|---|---|---|
| 9 | 0.15 | inside its head; 0.01 m from a face of the upper neck link, cut away | the jaw 33 % (0.077 to 0.11 m away), the lower neck link 1.5 % |
| 10 | 0.17 | inside its head; 0.005 m from a face of the jaw, cut away | the upper neck link 31 % (0.083 to 0.32 m, the top half of the view), the body 12 %, the lower neck link 2 %, arms and legs 3 % |
| 11 | 0.18 | outside | the upper neck link 11.5 % (0.22 to 0.32 m), the lower neck link 5 %, the body 13.5 %, arms and legs 4 % |
| 28 (the lunge ended, where the line rules) | 0.47 | outside | the head 49 % and 48 %, the lamp's rod in front of it 21 % and 20 % |

No dark inside, no hole and no back of a face is drawn at any of them: that part of the 12:06 mail stands. What a player would notice is a jaw 8 cm from the eyes, then a neck link 8 cm from the eyes in the top half of the view with the two eyes disagreeing, each for one step. How that reads in a real headset is UNKNOWN.

## How it was measured (all MEASURED on `build` e413bf4, 640x320, Lamplighter only)

- A throwaway copy of the check, removed again; nothing under `src/` was touched. From the test browser it sends 24 by 24 rays from each eye camera against the stand-in's own parts, cut at 0.05 m as the drawing is, and says which part each ray meets first; then the same with nothing cut; then whether each eye's place lies inside a part.
- The parts are named by their sizes as `src/creatures/standins.js` has them (jaw 0.11 x 0.05 x 0.14, neck links 0.13 and 0.12 wide, rod 0.025, body 0.36 x 0.51 x 0.24). The names are my reading of that file; the sizes are measured.
- The stand-in's scale at those steps: 1.126, 1.215, 1.321, and 2.7 when the lunge has ended (the "loom").
- The shares are of 576 rays an eye, a coarse count; they leave out what else stands in front (the player's own hands).
- Three runs of 206 s; the first read the wrong thing (a room's own lamp carries the same name), the second and third agree.
- Not measured: the same with the head turned (the sheet's other two columns).

Attached: the maps as text (`lamplighter-parts-map-640-on-e413bf4.txt`, letters for parts, both eyes side by side) and one picture, looked at: `lamplighter-four-instants-of-the-parts-map-640.jpg` (1,280x640; top left step 9, top right step 10, bottom left step 11, bottom right the lunge ended; both eyes each, 640 wide each, so smaller than the 1,600 ones).

## State

- My clone is `build` dc50adf (`check-23`, `play-16`), nothing of mine unsent. The other checks on it, last lines: "SMOKE PASS"; "DETERMINISM PASS" with the five hashes unchanged; gate "FAIL  branch  on team/xr" and nothing else; "built in 704ms"; "iwer files: 0".
- The whole VR check has not been run on dc50adf: it runs when `night-11` is on `build` (run 35, with R99's line), unless you want one before.
- Lunge measures and R99's line: prepared, not committed, as ruled.

No REQUEST lines: the path of the lunge is already R126.

## What the lead did with it
- Read after the re-read that followed the ninetieth compaction (12:25:49 PM to 12:29:23 PM MT). The correction is added to R126 in `kit/REQUESTS.md` and passed to the night builder with the builder's text, its map and its picture, after the push of these records.
- Its picture and its map are copied to `out/work/bundles/xr-parts-map/` and are not looked at by the lead yet. All its numbers are STATED by the VR builder as MEASURED on its machine; none is run by the lead. How two steps inside the head read in a real headset is UNKNOWN, as it says.
