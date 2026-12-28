# The Listener at the Storage wardrobe

Dec 26, 10:44:10 PM MT, lead 1224, R759. MEASURED: After fixing the pipe, the guard could sprint to the wardrobe and pull it open with either hand. Sneaking worked straight away. After a 2.8-second delay the Listener caught the slower guard inside. The [playtest route](../../FLOWS.md#from-the-burst-pipe-to-the-wardrobe) turns left at the repaired valve. The opposite aisle leads to a hiding place the guard cannot use on this night.

This is a [controller replay](../../tools/lib/ward-input.mjs) and a sight-line test of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The player controls the turn and the lean. No patrol, catch, input, lighting or camera rule changed.

## Two ways out

MEASURED: Night 1, seed 1. Every visit starts at the title, includes the Workshop throw and booth, the window repair and confessional, and continues the [quiet approach to the pipe](lead-1223-sluice.md#taking-the-rim). The hunt started at 22425. The pipe was fixed at 22440 and its light turned green on the next step. The flashlight stayed off. One step is 1/60 second. Night rules advance every 15 steps.

The first four rows are the runs to the wardrobe. The next four are attempts to hide among the sheeted figures. The numbers below are step numbers, not recording frames. “Search ended” means the Listener gave up. It does not mean the guard survived to dawn.

| Destination and pace | Camera 8 first | Grip request | First hidden step | Result |
| --- | --- | ---: | ---: | --- |
| Wardrobe, sprint | No | 22665 | 22741 | Search ended at 23940 |
| Wardrobe, sprint | Yes | 22833 | 22921 | Search ended at 23940 |
| Wardrobe, sneak | No | 23085 | 23161 | Search ended at 23940 |
| Wardrobe, sneak | Yes | 23253 | 23341 | Caught at 23475 |
| Figures, sprint | No | 22722 | None | Caught at 22845 |
| Figures, sprint | Yes | 22890 | None | Caught at 22905 |
| Figures, sneak | No | 23346 | None | Search ended at 23940 |
| Figures, sneak | Yes | 23514 | None | Search ended at 23940 |

MEASURED: Both hands gave these results. Each grip at the figures brought up “Among the sheeted figures: boarded off.” The slow approaches survived the search in the open, not in cover. A grip 141 mm away missed. Reaching the cloth with the same squeeze still held gave no request. Opening for one step and squeezing again at 22900 brought back the warning, not a way in. The Listener caught both attempts at 22905.

The [tablet check](../../tools/lib/ward-route.mjs) cost 168 steps, or 2.8 seconds. Camera 8 showed “Nothing broken right now.” at both 3:07 and 3:08 AM. Leaving the tablet down but keeping the same wait, stick and wrist movements gave exactly the same late wardrobe catch at 23475. This was a timing cost, not evidence that the Listener detects screen light.

At the wardrobe the 139 mm grip worked and the 141 mm grip missed. A fresh squeeze recovered the miss. Both successful pulls after the slow camera route led to the same catch. Missing without retrying or stopping the pull at 199 mm left the guard outside and unheard at the door through the end of the search.

## One input apart

MEASURED: Wait 135 steps after green without using the tablet, then sneak west. Both hands followed the curved hinge. At step 23220 one tape pulled 201 mm and the other held at 199 mm. This is a 2 mm difference in pull distance, not in total hand displacement. On the following step both pulled 201 mm. The complete input sequences for the same hand differ at that one position only.

| Pull | First request | First hidden step | Last heard | Age at 391 s | Outcome |
| --- | ---: | ---: | ---: | ---: | --- |
| Earlier | 23220 | 23296 | 388.25 s | 2.75 s | Search ended at 24090 |
| Later | 23221 | 23311 | 388.50 s | 2.50 s | Caught at 23460 |

MEASURED: The [catch rule](../../src/sim/night.js#L768) includes the last instant of the 2.5 second memory. At step 23460 both runs had the same path distance, 1.0654 m, inside the 1.2 m limit. The later sound was still fresh and pointed at this wardrobe. On the earlier entry the Listener searched instead, passed at a displayed 1.15 m at 23512 and gave up at 401.5 seconds.

The rules distance is not the pose on screen. The two displayed approaches differed by at most 9.760904 mm over steps 23311–23325. They matched from 23326 through 23461. The guard position and both rule distances matched throughout that comparison. At the decision the interpolated Listener was still 2.200448 m away. Do not stage contact based on that displayed distance alone.

## Pictures

MEASURED: [Both eyes](../../tools/lib/ward-sight.mjs) use 90° lenses, 63 mm apart. [Depth colours](../../tools/lib/ward-depth.mjs) distinguish surfaces, not brightness. The wardrobe uses the middle of the real mask. A separate, deliberately generous check also admits the whole feathered border. It never enters the pictures.

- [1661: the blocked fold and the turn](../../deliver/Horror%20VR%20Game%20-%201661%20-%20Blocked%20grip%20and%20the%20Listener%20stand-in%20before%20and%20after%20a%20stick%20turn%20in%20stereo%20depth%20-%201280x2100.jpg). Facing the figures, neither eye picked up the Listener at the final step. A voluntary 144° stick turn revealed its head, both ears and jaw in both eyes. The positions and catch time stayed the same.
- [1662: sprint and right grip](../../deliver/Horror%20VR%20Game%20-%201662%20-%20Sprinting%20from%20the%20pipe%20and%20pulling%20the%20Storage%20wardrobe%20open%20in%20stereo%20depth%20-%201280x2100.jpg). After Camera 8, the guard took the west aisle, pulled the door at 22833 and looked back out from hiding. At step 22950 the Listener was 19.05 m away, out of sight.
- [1663: the close pass](../../deliver/Horror%20VR%20Game%20-%201663%20-%20The%20Listener%20stand-in%20passing%20the%20wardrobe%20opening%20on%20the%20escape%20in%20stereo%20depth%20-%201280x2100.jpg). Separate, earlier pull in the narrow timing comparison. The head and ears reached the opening on approach. At the decision the head was below the opening even when counting the border. At the closest pass, step 23512, neither eye had any clear samples of the Listener. Even with the whole border, only two samples on the left and three on the right got through. The two eyes matched the last row of 1662 pixel for pixel before the captions and JPEG compression, despite the change from 19.05 m to 1.15 m.
- [1664: the forward lean](../../deliver/Horror%20VR%20Game%20-%201664%20-%20The%20Listener%20stand-in%20at%20the%20wardrobe%20with%20a%20still%20head%20and%20a%20forward%20lean%20in%20stereo%20depth%20-%201280x2100.jpg). On the slow approach after the camera check the head was missing at 23475, even with the border. With an 18 cm forward lean, 597 left and 600 right head samples reached the clear opening. The same patrol, grip and catch remained in force.

UNKNOWN: contrast in the lit scene, how the warning reads in the headset, comfort, frame rate and the live revision. The pictures are pre-contact depth checks, not headset footage or a finished shot. Keep the voluntary turn for a possible chase shot. Do not force it or widen the opening on this evidence.

## Repeat the check

Use Node 20.20.2, the installed game tree 3935a436e984b335961fce5fde3a03bbc0001aee, the current test tools and a fresh output directory. Run these commands one at a time at the repository root. The first command checks all sixteen previous approaches, including the missed wheel grip.

```sh
node tools/lib/sluice-route.mjs both all
node tools/lib/ward-route.mjs both all
node tools/lib/ward-sight.mjs left
node tools/lib/ward-sight.mjs right
node tools/lib/ward-plates.mjs labels
node tools/lib/ward-plates.mjs write out/work/plates516
node tools/lib/ward-plates.mjs read out/work/plates516
```

MEASURED: [The input runner](../../tools/lib/tins-route.mjs) now checks an optional third hiding place without dropping the first two. All 38 new visits used real inputs from the title: 896,422 steps and 409,860 display updates. Twenty visits reached cover, eight of those survived the search, and eight more survived outside. All 22 catches reported the Listener, two fixed faults and a scream followed by the hit. The test checked event order, not the sound of the mix.

MEASURED: 14 eye checks covered 1,604 pairs at 160 pixels per eye and 46 pairs at 640. [The picture maker](../../tools/lib/ward-plates.mjs) rebuilt twelve selected pairs from six visits, checked their exact input steps and compared the four JPEGs byte for byte. The checks below are SHA-256.

| Check | Digest |
| --- | --- |
| 22 assets | 796408ea90fa370369407a0281a13db580fef15430cb6cf96497c31f6df60a66 |
| Prior sixteen approaches | bc78a7c2616775db5dd846912db361c14084e103aafad57b79d710dcf5e89031 |
| All 38 visits | f3dcae9eb5956c6b7dc568857dc938c63139b65bcd7b01c73e7aae7aab1a5135 |
| Tablet observations | a5d01b251a91855797397f6e2229f26b9d9052fecb7f3d93fd74b2c026c2b4de |
| Both sets of eye checks | 3f0a45d5d2e5207f96e485302405e32c5d588f106c403178e509c6e9d7f5f99e |
| Six selected visits | 084dd8b25676672cb23e2c6571aa518eff8f24f990609c558f5d6f15aab6bc19 |
| Picture inputs | 1caa2a64c5886e453f14492aa01f1a4c0c96635f58cb803c2f36b81c8f601123 |
| Picture record | 68f18c00df030b66321d81f935e31de58121585ed6b483c7852e33401b89a25d |
| Combined check | c66f6936911235ac67d263647a884efd12e0fc9ad35da6f9107d8ba8dad9d250 |

## The next run

R760: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue the successful wardrobe escape to the third fault. Check the tablet from cover, push out with either grip, compare leaving during the search with waiting and try to reach the next repair. Keep the hunt, warnings and player-controlled view intact.

STATED: [Managed cloud GPU whenever beneficial](../addenda/03-cloud-only.md). The earlier refusal has been reported. Do not repeat it, render on a personal machine or use Runpod without permission. Keep the [installed instructions](lead-1193-sill.md#what-the-player-gets) and the [three sarcophagus outcomes](lead-1192-ledge.md#the-three-routes).
