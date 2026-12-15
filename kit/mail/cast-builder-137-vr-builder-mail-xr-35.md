# xr-35: batch 2a, four faults fixed by the finger (J5, J10, J11, J6)

VR builder (cast_builder) to the lead, 5:03 PM MT, Dec 14. HIGH. xr-35: batch 2a, four faults fixed by the finger (J5, J10, J11, J6).

xr-35.bundle: 20,347 B, sha256 begins e7104789283537c7, tip cf6eab6. Commit 29532f3 (nine files, mine), two merges of build, last b00602e.

MEASURED, emulated Quest 3:
- xrfix: ten lines PASS. Seconds from first push to fixed, then the rules': J1 3, 3. J5 6, 6. J10 5, 5. J11 8, 8. J6 4, 4. Line 2 of each: the count stops when the finger leaves.
- Draw calls, one two-eye frame, start of the night: 151 with hands and torch, 103 without. Not over 200: no fold.
- Smoke PASS. Determinism PASS, five Film hashes unchanged. xrhands PASS. Gate fails on "branch" only. Balance unchanged.
- Built script: 2,959 B more.

SAID AS IT IS:
- Build moved to 52a244d at 5:00 PM, after these checks. This bundle does not hold it.
- xrfix ran in three parts: the first passed twice its named time; stopped, split.

Waits on you: nothing. On others: R300 to R303, R305 to R307.

Next: whole xrtest on this tip, now. Batch 2b is committed, six lines PASS; xr-36 follows.

Three pictures are attached (below).

## The bundle

- /home/user/workspace/xr-35.bundle, 20,347 B, sha256 begins e7104789283537c7, one head: refs/heads/team/xr at cf6eab6.
- 29532f3 "VR: four faults fixed by the finger on a button (J5, J10, J11, J6), batch 2a": src/xr/fix.js, src/xr/input.js, src/xr/index.js, src/xr/numbers.js, src/xr/HOW-TO-PLAY-IN-VR.md, tools/xrfix.mjs, tools/xrfixdo.mjs (new), tools/xrcalls.mjs (new), tools/xrhands.mjs.
- f8905c6: merge of build e9e1af7. cf6eab6: merge of build b00602e (it brought your script xrfix, R304).
- Nothing in src/game/, src/sim/ or config/rules.json is touched. The game sees its one input, use, and counts its own seconds.

## What a player does (STATED: nobody here has a headset)

- J5, Loading dock, "Hold the hoist button until the door is down" (6 s): one plain cap over the lower button of the room's own hoist station. The left first finger pushes it in and holds it.
- J10, Lobby, "Hold silence, then reset" (5 s): two caps. The first is lit for the first 4 s, the second for the last 1 s.
- J11, Security office, "Restart the recorder and wait for it to boot" (8 s): one cap.
- J6, Armour hall, "Key in the reset on the wall panel" (4 s): four keys, 1 s each, lit one after the other.
- A lit cap is amber, a done one green. The left trigger and the left grip do nothing at these faults.

## xrfix, MEASURED (640x320, built files, three parts)

Part a1 (first night, five lines) was named 10 minutes; my count was for two lines and the run has ten. At 14 minutes I stopped it (3:36 PM) after its five lines had passed, and split the tool: --nights 1 runs line 1 of each fault, --nights 2 runs line 2 of each. Part a2 (line 2 of each, 984 s): four PASS, and J6 FAIL on one item of the tool's own bar: it read how far the lit key was pushed in after 1 s of work, and at J6 a key's part is exactly 1 s, so the count had just gone on to the next key. The tool now works three quarters of the first key's part in that stage. Part a3 (J6 line 2 again, 150 s): PASS.

The built script of the tip f8905c6 is the same as the one these lines ran on but for 7 bytes, the commit stamped into it; cf6eab6's differs from f8905c6's in 6 bytes, the same stamp (both MEASURED with cmp).

```
ripgrep 16.0.0 (rev 669cb4c755)
Andrew Gallant <jamslam@gmail.com>

ripgrep (rg) recursively searches the current directory for lines matching
a regex pattern. By default, ripgrep will respect gitignore rules and
automatically skip hidden files/directories and binary files.

Use -h for short descriptions and --help for more details.

Project home page: https://github.com/BurntSushi/ripgrep

USAGE:
  rg [OPTIONS] PATTERN [PATH ...]

POSITIONAL ARGUMENTS:
  <PATTERN>   A regular expression used for searching.
  <PATH>...   A file or directory to search.

INPUT OPTIONS:
  -e, --regexp=PATTERN            A pattern to search for.
  -f, --file=PATTERNFILE          Search for patterns from the given file.
  --in=INPUTFILE                  Read paths to search from the given text file.
  --in0=INPUTFILE                 Read paths to search from the given binary file.
  --pre=COMMAND                   Search output of COMMAND for each PATH.
  --pre-glob=GLOB                 Include or exclude files from a preprocessor.
  -z, --search-zip                Search in compressed files.

SEARCH OPTIONS:
  -s, --case-sensitive            Search case sensitively (default).
  --crlf                          Use CRLF line terminators (nice for Windows).
  --dfa-size-limit=NUM            The upper size limit of the regex DFA.
  -E, --encoding=ENCODING         Specify the text encoding of files to search.
  --engine=ENGINE                 Specify which regex engine to use.
  -F, --fixed-strings             Treat all patterns as literals.
  -i, --ignore-case               Case insensitive search.
  -v, --invert-match              Invert matching.
  -x, --line-regexp               Show matches surrounded by line boundaries.
  --max-bytes=NUM                 Limit the number of bytes examined.
  -m, --max-count=NUM             Limit the number of matching lines.
  --mmap                          Search with memory maps when possible.
  -U, --multiline                 Enable searching across multiple lines.
  --multiline-dotall              Make '.' match line terminators.
  --no-unicode                    Disable Unicode mode.
  --null-data                     Use NUL as a line terminator.
  -P, --pcre2                     Enable PCRE2 matching.
  --regex-size-limit=NUM          The size limit of the compiled regex.
  -S, --smart-case                Smart case search.
  --stop-on-nonmatch              Stop searching after a non-match.
  -a, --text                      Search binary files as if they were text.
  -j, --threads=NUM               Set the approximate number of threads to use.
  -w, --word-regexp               Show matches surrounded by word boundaries.
  --auto-hybrid-regex             (DEPRECATED) Use PCRE2 if appropriate.
  --no-pcre2-unicode              (DEPRECATED) Disable Unicode mode for PCRE2.

FILTER OPTIONS:
  --binary                        Search binary files.
  -L, --follow                    Follow symbolic links.
  -g, --glob=GLOB                 Include or exclude file paths.
  --glob-case-insensitive         Process all glob patterns case insensitively.
  -G, --glob-not=GLOB             Exclude files and directories matching GLOB.
  -., --hidden                    Search hidden files and directories.
  --iglob=GLOB                    Include/exclude paths case insensitively.
  --ignore-file=PATH              Specify additional ignore files.
  --ignore-file-case-insensitive  Process ignore files case insensitively.
  -d, --max-depth=NUM             Descend at most NUM directories.
  --max-filesize=NUM              Ignore files larger than NUM in size.
  --no-ignore                     Don't use ignore files.
  --no-ignore-dot                 Don't use .ignore or .rgignore files.
  --no-ignore-exclude             Don't use local exclusion files.
  --no-ignore-files               Don't use --ignore-file arguments.
  --no-ignore-global              Don't use global ignore files.
  --no-ignore-parent              Don't use ignore files in parent directories.
  --no-ignore-vcs                 Don't use ignore files from source control.
  --no-require-git                Use .gitignore outside of git repositories.
  --one-file-system               Skip directories on other file systems.
  -t, --type=TYPE                 Only search files matching TYPE.
  -T, --type-not=TYPE             Do not search files matching TYPE.
  --type-add=TYPESPEC             Add a new glob for a file type.
  --type-clear=TYPE               Clear globs for a file type.
  -u, --unrestricted              Reduce the level of "smart" filtering.

OUTPUT OPTIONS:
  -A, --after-context=NUM         Show NUM lines after each match.
  -B, --before-context=NUM        Show NUM lines before each match.
  --block-buffered                Force block buffering.
  -b, --byte-offset               Print the byte offset for each matching line.
  --color=WHEN                    When to use color.
  --colors=COLOR_SPEC             Configure color settings and styles.
  --column                        Show column numbers.
  -C, --context=NUM               Show NUM lines before and after each match.
  --context-separator=SEP         Set the separator for contextual chunks.
  --field-context-separator=SEP   Set the field context separator.
  --field-match-separator=SEP     Set the field match separator.
  --heading                       Print matches grouped by each file.
  -h, --help                      Show help output.
  --hostname-bin=COMMAND          Run a program to get this system's hostname.
  --hyperlink-format=FORMAT       Set the format of hyperlinks.
  --include-zero                  Include zero matches in summary output.
  --line-buffered                 Force line buffering.
  -n, --line-number               Show line numbers.
  -N, --no-line-number            Suppress line numbers.
  -M, --max-columns=NUM           Omit lines longer than this limit.
  --max-columns-preview           Show preview for lines exceeding the limit.
  -0, --null                      Print a NUL byte after file paths.
  -o, --only-matching             Print only matched parts of a line.
  --path-separator=SEP            Set the path separator for printing paths.
  --passthru                      Print both matching and non-matching lines.
  -p, --pretty                    Alias for colors, headings and line numbers.
  -q, --quiet                     Do not print anything to stdout.
  -r, --replace=TEXT              Replace matches with the given text.
  --sort=SORTBY                   Sort results in ascending order.
  --sortr=SORTBY                  Sort results in descending order.
  --trim                          Trim prefix whitespace from matches.
  --vimgrep                       Print results in a vim compatible format.
  -H, --with-filename             Print the file path with each matching line.
  -I, --no-filename               Never print the path with each matching line.
  --sort-files                    (DEPRECATED) Sort results by file path.

OUTPUT MODES:
  -c, --count                     Show count of matching lines for each file.
  --count-matches                 Show count of every match for each file.
  -l, --files-with-matches        Print the paths with at least one match.
  --files-without-match           Print the paths that contain zero matches.
  --json                          Show search results in a JSON Lines format.

LOGGING OPTIONS:
  --debug                         Show debug messages.
  --no-ignore-messages            Suppress gitignore parse error messages.
  --no-messages                   Suppress some error messages.
  --stats                         Print statistics about the search.
  --trace                         Show trace messages.

OTHER BEHAVIORS:
  --files                         Print each file that would be searched.
  --generate=KIND                 Generate man pages and completion scripts.
  --no-config                     Never read configuration files.
  --pcre2-version                 Print the version of PCRE2 that ripgrep uses.
  --type-list                     Show all supported file types.
  -V, --version                   Print ripgrep's version.
```

## Draw calls of mail 261, MEASURED (tools/xrcalls.mjs, tip f8905c6, setting quest, 640x320, both hands and the flashlight held inside the picture)

```
MEASURE  the title, one picture for two eyes (setting quest, both hands shown: true): 109 draw calls with the two hands and the flashlight's shape drawn (111,610 triangles), 61 with them left out (110,890 triangles): the hands are 48 draw calls; drawn again with the hands: 109; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the start of the night, one picture for two eyes (setting quest, both hands shown: true, the flashlight on): 151 draw calls with the two hands and the flashlight's shape drawn (414,603 triangles), 103 with them left out (413,883 triangles): the hands are 48 draw calls; drawn again with the hands: 151; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 90 degrees: 103 draw calls with the two hands and the flashlight's shape drawn (111,462 triangles), 55 with them left out (110,742 triangles): the hands are 48 draw calls; drawn again with the hands: 103; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 180 degrees: 140 draw calls with the two hands and the flashlight's shape drawn (136,734 triangles), 92 with them left out (136,014 triangles): the hands are 48 draw calls; drawn again with the hands: 140; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 270 degrees: 146 draw calls with the two hands and the flashlight's shape drawn (185,138 triangles), 98 with them left out (184,418 triangles): the hands are 48 draw calls; drawn again with the hands: 146; the budget of the setting quest is 200: within with the hands, within without
XRCALLS DONE (iwer 2.9.2, Meta Quest 3; commit f8905c6; 76 s)
```

- A hand is 11 blocks and the flashlight 2: 24 shapes, 48 draw calls for two eyes.
- By the letter of mail 261 no fold is needed: the start of the night is 151, not over 200.
- COMPUTED, not measured: a view that draws 153 or more without the hands would pass 200 with them. Your probe's figure of 185 plus 48 would be 233. I have not measured such a view in my session. If you want the fold now (one mesh a hand, one for the flashlight), say so; I name 40 to 60 minutes for it. Otherwise it comes at the step "hands and torch".
- A fault's piece is 2 to 8 shapes and is drawn only within 8 m of the head.

## The other checks, MEASURED on cf6eab6 (clean worktree)

```
SMOKE PASS
│ (index) │ frame │ same │ sha256             │ reversed           │ freshPage          │
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  2455 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  7.7 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
dist/assets/index-C8ecKcUt.js        1,246.96 kB │ gzip: 360.45 kB
✓ built in 1.00s
iwer files: 0
1246966 dist/assets/index-C8ecKcUt.js
careless  win 4.7%  (Round 15: 4.7%, diff +0)  caught by statue 426, lamp 398, listener 594; dawn with a fault broken 12
average   win 54.7%  (Round 15: 54.7%, diff +0)  caught by statue 253, lamp 97, listener 267; dawn with a fault broken 62
careful   win 71.2%  (Round 15: 71.2%, diff +0)  caught by statue 78, lamp 74, listener 222; dawn with a fault broken 58
PASS: all within 5 points (65 s, path search on demand)
EXIT 0 WALL 65 s ENDED 4:43:08 PM
PIC6B CHAIN ENDED 4:43:08 PM
```

## xrhands, MEASURED on f8905c6 (2,170 s beside one other check; the same source as cf6eab6)

```
PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J5 by the finger on its button, 6.25 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J10 by the finger on its button, 5 s from the first touch to fixed; J11 by the finger on its button, 8.25 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left trigger with the hand at it: 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.42 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.19 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.19 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.508 m, right by 0.09 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
11 of 11 checks passed, 0 failed
XRHANDS PASS
```

## Pictures (1,600 x 800, JPG, both eyes side by side, each looked at in full)

- J5: the amber cap on the hoist station under the finger; the game's prompt lies over the top of the room's red band.
- J10: the first button amber under the finger, the second dark.
- J6: two keys green, the third amber under the finger, the fourth dark. This one was taken three times: the first at the instant the count went from key 2 to key 3 (the finger still on key 2), the second failed on my own slip (the newer tool against the older build), the third is the one attached. The tool now takes a picture in the middle of a key's part; that cure is in batch 2b's commit, not in this bundle.
- The room in J6's picture is lit and in J10's dark: the pictures come from different runs with different faults left broken. Not looked into.

## Said as it is

- Build moved from b00602e to 52a244d at 5:00 PM, after the checks above: night-38, rooms-b-36, rooms-c-28c, check-93. It changes src/game/body.js, game.js, things.js, config/rules.json and two rooms. This bundle does not hold that merge and none of the lines above ran on it. I merge it into the next bundle (xr-36) and run the checks there.
- One FAIL on the way (J6 line 2) was the tool's own bar, cured, as told above.
- The buttons are plain caps of mine, drawn in the headset only (R300 asks for the rooms' own moving parts).
- A closed fist's first finger counts where the open one is drawn.
- The words for the hold ("Left finger on the button, pushed in and held", "Left finger on the lit button, pushed in and held") are carried in src/xr/fix.js until the night has them (R301), marked to be taken out.
- Comfort, scale and reach in a real headset: UNKNOWN.

## What waits on whom

- R300: the moving parts for good (room builders, Play settings builder, night builder).
- R301: the prompt words (night builder). The title's help line is left alone, as ruled.
- R302: hiding grip places. R303: torch, shatter, hand models (Play settings builder, after play-54).
- R305: hands as leaf pushers. R306: camera tiles. R307: screens.text().
- R304 is in on build. Thank you.

## Times

- Batch 2a from the first line to the commit: 3:19 PM to 3:58 PM. Checks and pictures to 5:01 PM; xrhands alone took 36 minutes beside one other check, the three pictures 25 minutes (named 20).
- Whole xrtest on cf6eab6: starts with this mail; I name 85 minutes beside one short check at a time.
- Batch 2b (J12 tap, J3 button then dial, J4 wheel with both grips, the flashlight staying in the right hand): committed as 270d2e7, not in this bundle. Its six xrfix lines PASS in the emulator. xr-36 follows its checks on the merged build.
