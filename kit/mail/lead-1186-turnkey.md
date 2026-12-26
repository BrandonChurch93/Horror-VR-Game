# From the Staff locker to the Antiquities case

MEASURED · Dec 26, 1:22:01 AM MT · R721 · Lead 1186. After the same left-hand push out of the Staff locker, the Listener caught the sprint at 591 s. Sneaking got the guard to the Antiquities case. Closing the door and turning the key finished the third repair at 632.75 s. The tablet showed no faults. The night was not over.

Keep the installed movement, hand controls, camera and hearing rules. Neither replay required a change to the game. Both visits started at the title on the same [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87). The guard used the sticks and smooth turning on an emulated Quest 3. Neither visit started with a saved player or a forced enemy position. [Play the route](../../FLOWS.md#from-the-staff-locker-to-the-antiquities-case).

## Pictures

- [1531 · Take the handle, push, step out](../../deliver/Horror%20VR%20Game%20-%201531%20-%20Pushing%20out%20of%20the%20Staff%20locker%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The handle changes from yellow to green. The guard is still inside when it turns green. Outside, the prompt offers the locker again.
- [1532 · The last stride and the Listener catch](../../deliver/Horror%20VR%20Game%20-%201532%20-%20The%20Listener%20stand-in%20catching%20the%20sprint%20to%20Antiquities%20in%20emulated%20VR%20-%201280x2100.jpg). Look at the lower left in the first row. The next two rows show the lunge and the last sampled close-up before black, not the instant of contact.
- [1533 · Across the room and onto the door](../../deliver/Horror%20VR%20Game%20-%201533%20-%20Sneaking%20to%20the%20open%20case%20and%20swinging%20the%20door%20shut%20in%20emulated%20VR%20-%201280x2100.jpg). The guard crosses the dark aisle without the flashlight, switches it on at the case and swings the door shut. The third row is partway through the swing.
- [1534 · Turn, green, check the list](../../deliver/Horror%20VR%20Game%20-%201534%20-%20Turning%20the%20key%20and%20checking%20the%20clear%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg). The red light washes over the door and gloves. The second row is half a second after the repair, with the hand withdrawn. The last row shows the Lobby camera, not a view of the case.

MEASURED: twelve different moving stereo views. Each row has two 640 by 640 eyes, left then right, and a separate 60 pixel caption band. The four 1,280 by 2,100 JPGs use the game's brightness. No comparison redraws in these pictures. Checked each in full and matched the RGB of each shared copy to its original. These samples do not measure comfort, speed or legibility on a physical Quest.

## The exit

MEASURED: both title starts matched [the longer locker pull](lead-1185-catchplate.md#the-door) through 764 packets, 2,151 rules callbacks and eight camera exposures. At step 32,221 the tablet showed “Broken: Open case (Antiquities)” below Camera 1. At 32,252 it was down. The guard waited another 45 seconds in H6, then reached down with the left hand. The flashlight stayed off.

| Movement step | What the guard did | What the game recorded |
| ---: | --- | --- |
| 34,973 | Squeezed the left grip | Holding the inside edge |
| 34,976 | Pushed 149 mm | No exit request |
| 34,977 | Pushed to 151 mm | Handle stopped at 150 mm. One exit request |
| 34,978 | Opened the hand | Handle returned to 143.75 mm. Still hidden |
| 34,981 | Kept the hand open | Exit under way at 583 s |
| 35,026 | Waited for control | Free at 583.75 s |
| 35,086 | Faced south into the Staff room | Still free at 584.75 s |

The [input check](../../tools/lib/turnkey-check.mjs) measures the hand from the rest position, separately from the handle. The callback at 34,980 receives the exit request while the player is still hidden. That callback lies inside the three-step input after release. There is no separate submitted picture at 34,980.

The two visits matched each other for 830 packets, 2,340 callbacks and all six sampled eye pairs through step 35,086. Then the sprint used full forward tilt and a stick click. The sneak used half tilt without the click. Both crossed D4 into the Service corridor and D12 into Antiquities. Neither used teleportation or a forced camera turn.

## The sprint

MEASURED: the Listener first heard the sprint and began hunting at 588.75 s. At 590.75 s it was 1.700 m away in the rules. At 591 s the direct and path distances were both 0.300 m, rounded. The guard had run 25 m. The result named the Listener, two repairs, two hiding places used and J7 still broken. On the quiet approach the nearest recorded distance to the Listener was 3.860 m at 613.75 s. It stayed on patrol. No hearing event for the quiet steps. These measurements are from the rules, not a listening test.

The [eye check](../../tools/lib/turnkey-eyes.mjs) compares each image with a stopped draw omitting the figure. A strong pixel differs by more than nine in the sum of the red, green and blue channels. Head counts are strong pixels inside the projected head region. Counts are left / right. They do not establish recognition by a player.

| Movement step or catch age in steps | Strong pixels, whole figure | In head region |
| --- | ---: | ---: |
| 35,446 | 7,217 / 7,254 | 1,895 / 1,904 |
| 35,460, last free step | 11,206 / 11,421 | 0 / 0 |
| 35,461, contact | 2,012 / 2,023 | 0 / 0 |
| Catch +1 | 1,806 / 1,813 | 0 / 0 |
| Catch +6 | 13,706 / 13,790 | 0 / 0 |
| Catch +16 | 136,598 / 125,552 | 83,690 / 84,254 |
| Catch +22 | 323,066 / 318,751 | 252,412 / 252,222 |
| Catch +82 | 338,582 / 345,765 | 263,744 / 264,397 |
| Catch +85 | 0 / 0 | 0 / 0 |

At contact the changed pixels were confined to rows 599 through 639 in each eye. The figure did not disappear altogether. Its head projected outside both views. By the sample at +16 the head was back. The pale, angular stand-in fills the close-up without a finished face. Both eyes were black at +85. UNKNOWN: the exact first step back into view between samples. Keep the approach and catch open for the creature work. No aim assistance, pose change or extra light.

## The case

MEASURED: the guard sneaked 42.45 m to the case at 628.25 s, turned on the right flashlight at step 37,710 and used the left hand for both grips. The door was already open at −50° on the first broken pose. The hand followed the hinge, let go, then squeezed again at the key. The [movement replay](../../tools/lib/turnkey-play.mjs) checked both parts with the phone still installed. The guard stayed at the case throughout the two grips.

| Movement step | Night time | Door or key | Repair time credited |
| ---: | ---: | --- | ---: |
| 37,771 | 629.5 s | Door gripped at −50° | 0 s |
| 37,816 | 630.25 s | Door at −33.33°, rounded | 0.75 s |
| 37,875 | 631 s | Hand between grips | 1.5 s |
| 37,876 | 631.25 s | Door shut at 0°, fresh key grip | 1.5 s |
| 37,921 | 632 s | Key at 36° | 2.25 s |
| 37,965 | 632.5 s | Wrist at −90°, key at 88.8°, red | 2.75 s |
| 37,966 | 632.75 s | Key at 90°, green, prompt gone | 3 s |

The game accepted 90 movement steps on each part. It credited six quarter-second updates on the door and six on the key, none in the gap. The last red and first green displays are consecutive movement steps across a rules update. The wrist reaching the end of its motion is not itself a repair event. The PA, phone and case repairs registered at 314.5, 359.5 and 632.75 s.

The light gives better feedback than the key. Removing the key at 37,921 changed eight pixels on the left and one on the right. At 37,965 and 37,966 it changed none in either eye. Omitting the instruction did not expose the key. All 387 left and 400 right samples on the small signal lens were red on the first display and green on the next. At 37,996, after the grip opened, the key changed 122 pixels in each eye. UNKNOWN: which surface hides the key during the turn. Do not assume moving the words would fix it.

The guard switched the flashlight off at 37,997 and raised the tablet. At 38,043, Camera 1 read “5:17 AM” and “Nothing broken right now.” The picture, job strip and nine camera buttons fit in both eyes, with zero prompt overlap on the job line and buttons. The print is small. At 38,089, 634.75 s, the tablet was down and the guard was still playing. The empty list did not end the night.

## Repeat the check

Use the game inputs at 856034ec4579f9cd9f31c101ff161e378db49e87 with the [two authored routes](../../tools/lib/turnkey-route.mjs) and the tools in this record. Use new names for NEW and PAGES. Run separately under the project monitor and check available space first. The [earlier archive](lead-1179-amber.md#repeat-the-check) supplies only byte-identical RGB for compression. It does not supply positions, eyes or actions for the live visits. For saved visits and pages, omit the run and write commands.

```sh
export AMBER=out/work/amber561
node tools/lib/turnkey-live.mjs
node tools/lib/turnkey-run.mjs run out/work/NEW
node tools/lib/turnkey-run.mjs read out/work/NEW
node tools/lib/turnkey-check.mjs out/work/NEW
node tools/lib/turnkey-eyes.mjs out/work/NEW
node tools/lib/turnkey-stills.mjs labels
node tools/lib/turnkey-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/turnkey-stills.mjs read out/work/NEW out/work/PAGES
node tools/lib/turnkey-after.mjs
```

MEASURED: SwiftShader, two new emulated Quest 3 visits, 126 local requests for 125 distinct resources per visit. The earlier comparison used the same renderer. All 46 moving eye pairs matched the held and restored draws byte for byte. Stereo layers include diagnostics. The sprint packet count includes seven catch submissions after contact, not seven more steps of running.

| Route | Packets | Movement steps | Rules callbacks | Moving pairs | All stereo layers |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | 850 | 35,461 | 2,365 | 21 | 92 |
| Sneak | 958 | 38,089 | 2,540 | 25 | 156 |

MEASURED SHA-256:

- Installed package 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. [Controller programs](../../tools/lib/turnkey-live.mjs) bd4e95b54db459b15e6afcd0e287a6c80c8ad995313c80821486dd811e2f0c21. Rehearsal 57aea37c117648ff55349c4e0a89d99d0fc390d7dbc9d0ddb113f036b7e609af.
- [Fresh visits](../../tools/lib/turnkey-run.mjs), sprint 6a3a70caa60243ed13045785ae3f6dccb5179f025e11d64ad5839c025e6fd44b, sneak 2aa606e3e7e7715ab5694d013ee68be17b482f844956f379fd9f2a9ec28bfe2a.
- Metadata d31e1f7508267b853dfb2c0b53fe93c8a3add44581c631d96537784682124837, RGB a7fdae1e6efe85f6f865d02c7aa7896a83a4e58abb543b82430b8290f76c9693, index 7c7316ac927a839e86ea6178d9e1c0aaa1136a902795a5b6de5c78deae853103. 17,021,553 bytes. Of 248 layers, 107 distinct and 1 reused from the dictionary.
- Rules and controls dfb86de6f0d9d173bf9c317ad4b9a85d9e533be75758f34ff753e0129b540b41, eyes a505d7c9edae0b1abb29772d516c4c6a1a13345b44d797ad6bd9a06ad393c23e, [picture record](../../tools/lib/turnkey-stills.mjs) cc1d7a3cc14ebbae04e916d55a0cc8618e5958b192927362fdbaafaab6b10e86.
- [Controller-only follow-up](../../tools/lib/turnkey-after.mjs) 9055c41b0d061edcc80f8ecd8f9722710723e56b22d48e0958f08eddb74472ef.

## The next run

MEASURED in a separate controller rehearsal, not stereo footage: Staying at the case led to a Statue catch at 651.75 s. The Listener caught the sprint to the upright sarcophagus at 641 s. The Statue caught the sneak at 651 s. Both approaches offered the handle before contact. Neither tested a squeeze. Each new start matched the 958 quiet-route packets and the movement and rules through 38,089. The first offer means the game selected H17, not that the player's hand had already gripped it.

| After lowering the tablet | First recorded offer | Catch step | Result |
| --- | ---: | ---: | --- |
| Stand at J7 | None | 39,106 | Statue, 651.75 s |
| Sprint to H17 | 38,390 | 38,461 | Listener, 641 s |
| Sneak to H17 | 38,900 | 39,061 | Statue, 651 s |

The sprint planned to finish the reach at step 38,491. The sneak planned to finish at 39,066. Both catches came first. A quicker reach or an aimed retreat may change the result. Neither is a proven escape here. The [earlier flashlight approach](../../tools/lib/effigy-route.mjs) belongs to a different night.

R722: On seed 7, start at the title and keep the first 958 quiet-route packets through the repaired case and lowered tablet at step 38,089. Reach for the upright sarcophagus H17 earlier with the left hand. Compare sprinting and sneaking in the dark with backing away while aiming the flashlight with the right hand. Check the offer, grip, pull, entry and any catch in both emulated eyes. If the guard survives, follow the patrol through dawn and check the report. Keep the actual outcome, unforced gaze, stick movement, timing and installed rules. No new van poses.
