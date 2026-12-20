// Lead 946: a second allow-list, separate from the static package audit.
// Do not substitute the development server, a different revision bearing
// the same short prefix, or even one byte of a served file.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {game,tree,js,sha,digest} from './locker-night.mjs';
import {entry,media,inspect} from './static-night-package.mjs';

const eq=assert.deepEqual;
export const original={game,tree,js,asset:entry,files:130,
  html:'0190ebb589895ced5fc99d470c8df0a51dda743b956d5ca5d2e4f23ed42595c8',
  manifest:'6b28755026bc0bbaa810c6bcad999cee946377c5c4f11fe0c6d3edd7d38f322e'};
export const corrected={
  "game": "b0c02c40e28e507917801d1e70f5a5d059040382",
  "tree": "01db22a7023958dc58b8f9cccd386646a2479730",
  "js": "7b244285a708f0880c3f7f39e87979a728ac6b8679af08c23dd46957e18f54b0",
  "asset": "assets/index-DG7s8pzG.js",
  "html": "a73bf93ed7cce9eab959bba89884df24101d9cec63bd272778519e6683775a0a",
  "manifest": "5e0820e38f352f83b81f6ec6c3bdc92f22f4557e3eebe293018687437f8be5a1",
  "files": 130
};
// Lead 947, matched stop, rate and movement-border build only.
export const measured={
  "game": "530048b18b8f6b8569e7152b405a6eb2fdb5c905",
  "tree": "70e3f8f9d90a686983ead5fbcccd7831ed057ee0",
  "js": "1afa66a55feaea7c25aad01c6c06c421691db2ddb62ba4c855b6997e4d4c57a6",
  "asset": "assets/index-VO5d60Cf.js",
  "html": "fa964fe595680c14d03edd854ca98d41db7aee8cedda006b846aa9be05d10400",
  "manifest": "3723a0cc21ee2f6a04368f67c727c8169945611f31fb621a92a6cb0352f27c9e",
  "files": 130
};
// Lead 948. The zero-error production worker has a separate package pin.
export const packed={
  "game": "fc1b7bc4b97bf1951b2aa3f2de0c535c70f715cd",
  "tree": "dd193219110ba74e57e6ec2b3e56b04541fb1e00",
  "js": "bd54f4358c0e7884fc4ea952d61a4a25f651aad3df58298f3ef2ed8b2c448dde",
  "asset": "assets/index-B1Vd_jU5.js",
  "html": "7d188864566298176f263c15123fb6f9d009f7aa9d262c29d143f2a948fb9e5b",
  "manifest": "e9d224403a12394ce3a3e4e92c931010abac833cd384e6fe4e0c3d59b2311500",
  "files": 130
};
// Lead 949: an isolated test target, not a claim of acceptance or deployment.
export const solidGame={
  "game": "4b4d5266a291de7061683cd42c56bc46127dafb1",
  "tree": "542a12eb80554143f82b4951a5a93dc879f97a5d",
  "js": "f901147350aac0bc6f638491716760755d2c8591178773874cbd2ed1b82889da",
  "asset": "assets/index-CLPrKsjP.js",
  "html": "fd143836db7de59677db221d95da5e5b9148a10dad7aa360a657bf55e505eb22",
  "manifest": "bd77141a89a165305a2780ddc4d88ec4b0c41010e426838f0f5ebb4115fa7e81",
  "files": 131,
  "solid": {
    "file": "assets/solid-BpTmw90s.u8",
    "sha": "574a4a525c38a213169f18eefd4e8c6669a6fd9a3b31f772bb1b5eabdb1cefa2"
  }
};
// Lead 950. Isolated triangle bake test target; not a public release.
export const surfaceGame={
  "game": "cd7f6e948b945c5389587f368fcddcc7ed338bf6",
  "tree": "5c484efba01ccf88ddb64ccc7660dfeae8a1c6d1",
  "js": "4f2f32273e3bce374aaa4ff28dd93ba4cc6243e11feeea25b66169870558f9f9",
  "asset": "assets/index-OSyBFolR.js",
  "html": "9b742b1ff04e7d4a39e010d4389e861eb938de4b93a036201d42362cca66686d",
  "manifest": "e9cb5ec8cb267236290eaa92a792bdc1b3796c85d6871cb3c39f7dbd0c177cd7",
  "files": 131,
  "solid": {
    "file": "assets/solid-PjOE6fBf.bin",
    "sha": "56170a5952ce756e897529208c844c0fcaebe98dfee7680153cd5d70baa39d08"
  }
};
// Lead 951: only this isolated build moves mouse launch to the held base.
export const carried={
  "game": "0d5fd1743536554fe29cf4f837bf0a2f90eedbaf",
  "tree": "eb531b9f724021079a0eaf1ae5ba3ca12a7074bd",
  "js": "50456dd405cf8e86c430fd3d872ec69cbc4f3c3c79c627aca4e9f72eb149e2c4",
  "asset": "assets/index-Bsyj-iy6.js",
  "html": "2bb2f1be3fc81a0cbb2de65902c9d5d84afd4cc28281b168db1f6a927c0a5c5e",
  "manifest": "5571afbd0705b173d8e0d26eb43f635fa31483925d1059dda1c00c1bb2fc891d",
  "files": 130
};
// Lead 952. A single bell strike. No alteration to the previous controls.
export const rung={
  "game": "74c8f2e67c3cc9c91c602ac287be085a415629a6",
  "tree": "47be43566c4b93babf8cbd4d274d8f431a3ac2e2",
  "js": "c2805800fa3dc1a9fb3f27750ba675771a6b13807c5c29ff52360f3898b71565",
  "asset": "assets/index-D6d9gfNO.js",
  "html": "95c40a13ba2f1b31677863399c7137eaac5a446606df24e3048d5137fa6069ba",
  "manifest": "c2fc4a4d312449e0daf6e4e37cca9a41355296cd92edd0dee545be2e9968d30a",
  "files": 130
};
// Lead 953. Identify the switch prompt change independently of its parent.
export const outage={
  "game": "2fd4c79078e0a83704704945744f1a975fceef2e",
  "tree": "0beab15d0c6aa3f3d3155c765e6b1ec4fa76d14b",
  "js": "e4903e6f8a23fd6318f22b41d17d45d5fbcf21945b179deac8c409564678c724",
  "asset": "assets/index-G_hScpnh.js",
  "html": "3434bdce1e70fdf09c8323cfff106d5647eeb8d6dd7c0e034a4adf04941e56e7",
  "manifest": "c8cb5050807598090880ac610b2d20ddeb652ee9a0d340925bf3663643a33279",
  "files": 130
};
// Lead 954. The production build with a shared hinge and grip target.
export const hinged={
  "game": "890240682146ac16fc2625bb1637702005da1895",
  "tree": "00751cbfd8ded8e65c847c9b16be6b6cb67ebd38",
  "js": "106f9cb2fece2602ccc5df22b2fb53a706c968b8b1f2b342a33c5dd20da988ce",
  "asset": "assets/index-DkgX9Km-.js",
  "html": "07a24df33a88b775daf2c7f7d11a8549e5ef3e8a13dade59247bce9d770c43b0",
  "manifest": "d1d1b7068a0b79ccc1b8537cfabaf21de5c7ff1ba221d0a7cb0e89656aadca1c",
  "files": 130
};
// Lead 955. The production game with one released step between trigger pulls.
export const triggered={
  "game": "7ff90e36bf07816a9ed96ad15d056bcc79883607",
  "tree": "8b8458e7ce44c5451e9fb3874aa831822a98a64d",
  "js": "f8a83430094b495d6fb70b719cc509c842cd36ff5e02d3b38911cb9f54bd0766",
  "asset": "assets/index-DMztuIN3.js",
  "html": "2f4faab8bf9bb219968ea61c6aecd4d22848cfd0e72113ba3ca1bb375a19305d",
  "manifest": "c0be0538d247c770611c9de2ae8736a08a1f5aed97632a01093a483893980a5b",
  "files": 130
};
// Lead 956. Play's gallery mist and Night's picture-time hookup, in order.
export const misty={
  "game": "f64519601b3e7afa9841b8d2fc17d38a7c310006",
  "tree": "baa4d5fba1273d8cf6b8c2501bbfaf75782893ea",
  "js": "866e85641aae015104b600467a9b3cf58c72f1a68e1c536a7557167dae07feda",
  "asset": "assets/index-rPUsL_yA.js",
  "html": "f42969b84c06fd6da9184cb9b39566e20d39da259a93f79eb3a38ecc938bcb92",
  "manifest": "84dfc3e7f68e8f22a408a913f6e92a20246c0e15cc55c21f380f65ad26d4fd03",
  "files": 130
};
// Lead 957. The open Antiquities case with a second mark on the hinge post.
export const cased={
  "game": "230b292915adb82e2f3bd4e1f44e543485788bf6",
  "tree": "6a0042acb4f531bf96329f1dc7190f055ddd7a24",
  "js": "cc985a717300967de8eb96ef8b937606c7cbedcf82736fe02539d1f588799b55",
  "asset": "assets/index-3CfDVV3m.js",
  "html": "9f6ad9425aa2b1c9168d76696972dde0e6d432858b3d585f64dd42f331c4cefe",
  "manifest": "8719c6688ab7d85d85332cc9c1377d9998a92ba8fdd6c4e4e547e5e22a0bf0f1",
  "files": 130
};
// Lead 958. The gallery and H20 walks use the same three input changes.
export const relayed={
  "game": "34e79529af0da260b5b82ff4fbd41d862267cb56",
  "tree": "5e49e2b4e9cd2cbab7d68386edcc686ac66c8d95",
  "js": "70d64236f76e362e91323992b7420da0e3081f1bf90c156fbef1fa3a1a377575",
  "asset": "assets/index-BOdWTsOQ.js",
  "html": "5bc13205b511cc91cb0e60b80191a513864659adb4a65511306e1c7a912500dc",
  "manifest": "200cd76705a8f7cb5191f0c0eaf72381e3808ff527528b250481cb7f0c2b308a",
  "files": 130
};
// Lead 959. Fixed oak and one J9 signal; no moving cupboard parts.
export const signalled={
  "game": "2adadf393dde83daa604604ae7c12bb6dd8f4571",
  "tree": "aa310828871b3c1ba496dce495b2c41761a6fb85",
  "js": "353b7de4fb2df672e207b69ff7db33050a395b58d5676bda9050d6fd330724bf",
  "asset": "assets/index-CGLlVRBt.js",
  "html": "473603b396cae3d65abba6ea3558784d6c6d0ded13fbaa483b98036df3ebcf60",
  "manifest": "47db3621615294c6ffc333b33c06680d6504eb3438eab71bd531bdcbe81f88aa",
  "files": 130
};
// Lead 960. Same cupboard signal; measured travel on the stand-in slide only.
export const pulled={
  "game": "f8b1b3c198aaf3322c7b0ae2f8acaa670aeff416",
  "tree": "de6817788cea9c0f9cdeb4de8d5e1b001540a1a9",
  "js": "402b64c9d396167b3f65c0e3027c21ded47c6dac33783382a8afd9d4899da821",
  "asset": "assets/index-Dk2uwsFU.js",
  "html": "71ce20ad23b4bfd4ed5d648b4bc48985df27a9f431e53d944521faf41ab4b09a",
  "manifest": "3b43b86d5ee6751c7cef1c621136a5b453a0d8c870922c112ec6eea1baee1e46",
  "files": 130
};
// Lead 961. Same stand-in door, but credit follows a swing, not a squeeze.
export const swung={
  "game": "8bb7a60db2aa5762587d13f4ef7d20d01c2a577d",
  "tree": "8e5c1157b45c44f9c8d7d0f292f8d410f335c007",
  "js": "302045f987f8512e6d0618130b1420eb92cd6e887f6f6bf3313d1a9e80096030",
  "asset": "assets/index-CeGH7U3m.js",
  "html": "dc1e5a75ee386adf607449bf345ac39a07696b196927121f1cab98463cc10bc2",
  "manifest": "eeaa863dd2b282608b30d32d7c15269b9178f9fb97c66509e3b706be54c2d27a",
  "files": 130
};
// Lead 962. Same repair, now with a permanent wall mount for its warning.
export const mounted={
  "game": "41001a61fbd406ff32f126883db3976af1794fba",
  "tree": "b0b446cebd39023f9c5c8218fa85887f3978411d",
  "js": "97b4a10614adb8efeae51f22b8c8910860dde8481f1ca98caef0c33160faaeb9",
  "asset": "assets/index-d2HmtKmt.js",
  "html": "e3c00ae7ffa576046deab589ed050acf67e893b9d67d193077a12b1be9e6aab1",
  "manifest": "95ed068c391a7bd8030ddbfc138c16353568f3b526dcaa7e81f981885e19cb0d",
  "files": 130
};
// Lead 964. The flashlight trigger has to be released after losing the
// controller or returning from the system menu, in the same session.
export const restored={
  "game": "97e8350f4292b7a5378063f8831a10f7f4d901a0",
  "tree": "39e0f50eadf05e79034cc106a9fdfbca24fdce43",
  "js": "958f2d57edc8ee826727416de4a2ab39e634aae4fdeb9e3e554ac6707f638412",
  "asset": "assets/index-DnGPE0tU.js",
  "html": "2cacb2ff57248243e083b29086413d643fd2b4dadedf69b6d3bd336ee3fe17cf",
  "manifest": "7cabf60061e5cd8028902bef2de889d693412b1315d9e4983476222cb2f8de82",
  "files": 130
};
// Lead 965. Use these exact assets for the Statue's two-handed catch.
export const reaching={
  "game": "9e492bd9616638ce1704d097a876b38f23947b68",
  "tree": "6ff0cb339c79e4cc53d8801ef1703758e67ff182",
  "js": "a31f8cc4b3c28f8eea97f4c9c7bd88175d45c04dd4cda863cdf8d970803b5e39",
  "asset": "assets/index-CrNf1bH6.js",
  "html": "f8a2b845ca870fcb571425b331514cb3711c03da94beee3964457847187a1ef0",
  "manifest": "0217938d89f1acc0e002d174051466ebafe72a17a4620088e05d90fa9d1a3d5c",
  "files": 130
};
// Lead 966. Pinned only for the isolated jaw comparison.
export const gaping={
  "game": "aa695e6c64ad9425106363fa096d7acb003f9873",
  "tree": "da54994d9ad3c77d3b3e87340c0e080147cdb60b",
  "js": "9c5c6f2f3539c9085eec8dd9aad59a5adfdfffec2a7416365bdfecec243b0503",
  "asset": "assets/index-DU-nOYZL.js",
  "html": "ac929f20b439e919db8c8f97ff1f375b2a8425b2dbcb9462a4106d74a2efaee5",
  "manifest": "b6404c775565f468e1ac710db8af2ca561b07d454f755db1334e531386f090de",
  "files": 130
};
// Night 195 is a direct child of records 288. It does not include gaping.
export const recessed={
  "game": "81e0e7a7dfbbbfe2423a55802de8e199b9561948",
  "tree": "dedbdad5c43283694c5fb51201ce2c45f9f32dde",
  "js": "01105bf6515cd49c40ea9fd6034691284fb7642729b0c17839a1c17e2d1024cf",
  "asset": "assets/index-D2bhTnkN.js",
  "html": "3d5d42c534ce3daf776e7e68202fea4b804c8bd55cc01a209e3140878af9f56d",
  "manifest": "62af0052323cbd2e05cdc58f2729e5c2308d618ce51b403eab72d6e735dd5bb5",
  "files": 130
};
// Night 196. Compare the low-eye correction only to its immediate game predecessor.
export const clearance={
  "game": "5568c0b692f4104e4556a1ac4d800694263bf40c",
  "tree": "8db0ed0cc9b866e264ea22f5149dcfbb9b089311",
  "js": "2da479fe337c018255ce39c1a80906f44e1fe4d6009d3a615df1b609612fb8e9",
  "asset": "assets/index-6smvGLlP.js",
  "html": "e2a0c9161c5a302f779a378fa7a67785e09d188d8d8db95876b9f295a50c0947",
  "manifest": "90eaa70260b25accf38452624a3f414a97b2d04f71d76d86f364d49d2841cabd",
  "files": 130
};
// Night 199. Test the approach with exactly the release used in the replay.
export const approach={
  "game": "85627279ca6e18f70961e8fbc9c7e8755fa37c83",
  "tree": "fd529ed7af6acb91f8cd58a95ee17c7371d772b0",
  "js": "7721583de683aa71b8b5d4eaf539383a661e67f68afb6d80e7d951f74cc62526",
  "asset": "assets/index-BC2Mcntf.js",
  "html": "fc6a44fef63c7fad76c72e92a7a4c470ffcbb988fbb7294cc0b5b842f80e06d1",
  "manifest": "13702f15dc4d0e09e7eb1562ce6d195365051a753e17243b70478d15bc597acd",
  "files": 130
};
// Night 200. The last isolated neck trial, never a replacement for B's walk.
export const approachC={
  "game": "cb4daa3d17283a49e7b1e6254dd0c1cdd398a62c",
  "tree": "1307993616cf87f268f5edc9e25bbf89ad2b3098",
  "js": "0e16e945fa43da223c696d7c5fd3f0e70c8e42208a6e5a8e26c608d654501481",
  "asset": "assets/index-Bq1u7Kri.js",
  "html": "18a695669af024bdcc14216ee663bbfdc51970faec325db3f4884fb8349a0df3",
  "manifest": "2d02ba48baf1c10154cb7acc52b227815ba973fe9b9d372e25b49bd50b607ec2",
  "files": 130
};
// R474. The reset candidate is pinned separately from the failing control.
export const statueReset={
  "game": "5937b417e4769abcd874ab5172afaf8dadc2c922",
  "tree": "f69cef54f98645c468e5553d86c10ed6a377eaab",
  "js": "b65e85eb102238feffb98973b67de5ce91180f32a1c0d60ef7194a1e22ed126a",
  "asset": "assets/index-CSyqPJ-Z.js",
  "html": "0b81ae77e843a8c3eb2eb4141f2449785b9747e13e17d8bded93f000e23ecee0",
  "manifest": "14165de840b517131c2a48c35e746b72ca90ae973239f739d56c6f21815514e3",
  "files": 130
};
// R474. A separate trial for the two Lamplighter neck turns left by a catch.
export const lampReset={
  "game": "0cf0e573647b6b3b2fb67d141708b6f7a016b5af",
  "tree": "703b3d5dfea170b218a4f70c751a8f2d21b143ca",
  "js": "cf016b525e34c81cfe79a131fa50408e0fd0374010ae6fa144cf6b2e0323e65f",
  "asset": "assets/index-C8LIHvnr.js",
  "html": "fef9bbd80ef453ebf94ee0d8fc992800c286801d5298648a372523265e6f55be",
  "manifest": "ce282e7051338a0036165b38f8371af15a2b173c443376d676ac9d29c35b727a",
  "files": 130
};
// R474. Only the Listener neck reset differs from the previous playable tree.
export const listenerReset={
  "game": "5400bff508825e806e128087062881f463700d89",
  "tree": "07340cd7206740cbf1334209f83360150491316d",
  "js": "d6813bfe19b848b2538f9effb36ca9a87cf69e589cc6b469511ffaa7517a8df5",
  "asset": "assets/index--cucNYig.js",
  "html": "49eca1da14d618855eac0561cd1523aa2a3c43cfe3774ca07756b092c4230126",
  "manifest": "e4f53e092845ad3c97a300c7955742d1742a51c118dbc573e7782e4eda857e5a",
  "files": 130
};
// R447. Lunge and reset of the two Listener ear hinges only.
export const listenerEars={
  "game": "76fa0c7b8e40d530f0b9c0949167750f13c927ea",
  "tree": "3afffee2f82990bec77241b13808b9193cbf24a3",
  "js": "07aabdb2a4829a44f9014261f18ee6504f85df1a956bf10e22b297e8bc961ca1",
  "asset": "assets/index-DdAVoTn_.js",
  "html": "5c720b16a54f3e6bdf74cc9c5e91fdbae9ce0822908cc6729ddbcf61e599558f",
  "manifest": "9d49ee7b1f3d37fc9c3f9fd34200787bfdbbc94d5324e1ee31dcc7116ebc6e35",
  "files": 130
};
// R473. Only the input sampler differs from the playable game.
export const heldReturn={
  "game": "b3425757d19f58f2aea04aa80298b4999976ed7f",
  "tree": "10056c7316196d64e7664ae345ac1ac82cd7d8c6",
  "js": "c3f921f5add3f56ddb4411f12ad1486ebb4353544997b433396585ce6601ce14",
  "asset": "assets/index-Uj9Yucr9.js",
  "html": "8d13ba51bd66c43cd400654d7b92c8588a7d25fa9e377d3ec94f37c9000f9649",
  "manifest": "7853bec8362f72d015514439de47beea69ff982de0155f30ac97d87092ee1e8b",
  "files": 130
};
// Lead 979. R477 stick return trial, isolated from the VR 261 witness.
export const stickReturn={
  "game": "1ab14c94985096b6dee5687749739d462f3de04c",
  "tree": "26944676d2d6adf24b28585d9bc836f2c22ccc0d",
  "js": "11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407",
  "asset": "assets/index-D26bEknd.js",
  "html": "2024559e64b53e8f914c51c11719c10bc65f35c6aec812d99b379286f232cc68",
  "manifest": "69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c",
  "files": 130
};
// Lead 982. Isolated VR 263 text layout, never the accepted control.
export const exitTrial={
  "game": "46313b6356efb7ab8d3129eceba9d547960ea42b",
  "tree": "fbba97b901868aa76e10d22512e98c5a2c72deb5",
  "js": "552ca1a3340214889015c123d0a7d5f5203745d1874e8d8040c36d2bffebe1ff",
  "asset": "assets/index-BsYcI_IF.js",
  "html": "821dd5016e05a2a9898de40801c1d8473bb6abb31fbcd16e67a6e700ba07ab4e",
  "manifest": "55fcdf2a3bf14357f043ebc6f76ed1cfe5d953c9b822654b6faea1c9314443ac",
  "files": 130
};
// Lead 983. VR 264: two placements share the same lettering. Trial only.
export const exitPair={
  "game": "c2e7deb38f4fc4608679d3f32b2d353a3ca5a257",
  "tree": "e2d86a202ed6ab6c6e97859b465bbd749bba13a1",
  "js": "9c92f8ef6948dbeec7a41e95f777a346f926948c629f41965cdfa186698dc371",
  "asset": "assets/index-BXXWIKsr.js",
  "html": "d8d42af5185fc14f95eb752969d3034c97a7e2537d59c1921b9286b98ad2eba4",
  "manifest": "40ed1d0d45c88bdf1f79ac24ad07e34162952034cc82c27de0064b449d0489b4",
  "files": 130
};
// Lead 987. R467: speed test instructions only; keep the older board as a control.
export const introGame={
  "game": "2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d",
  "tree": "de2d0d124f377889e7bf4cbf436533475ab5aa27",
  "js": "e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77",
  "asset": "assets/index-B96SBDFc.js",
  "html": "f34f4dbc046b7233d92d94694390e8f755c79eb3673c307f5f18505dc47304b1",
  "manifest": "f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986",
  "files": 130
};
// Lead 993. R483: headset-only breaker wording, separate from the R482 control.
export const breakerGame={
  "game": "30e34b47af0a4e04c843f08e938734beffccd640",
  "tree": "a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef",
  "js": "5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3",
  "asset": "assets/index-DN1zRzeQ.js",
  "html": "7cd5c0cca54c4145cfb8fa43b855b7e984c335b600da05f2e8e5e6bf1515fa89",
  "manifest": "f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade",
  "files": 130
};
// R494: isolated VR owner's comment-corrected H2 proposal, not a release.
export const vanProposal={
  game:'ed6da38aa9c5b9eb2f81d8f14c4065003a038a15',
  tree:'26921d63dd0051522c5b6c6c47f4438f4162e9cb',
  js:'742bb05cccb13e096aedffcb1aec263e1f18aa37d8cb6b41c6c091a4e7007f4e',
  asset:'assets/index-Dqw-QyLo.js',
  html:'e646fc64bf083b1716b49e2aa17cf99aa15be6bb0262b39d819b0928e60b81b2',
  manifest:'c24e7cb36ad2f663f4ed7a5c1e080550c0186ae602816d6e427234d4fd5e629a',
  files:130
};
export function pins(id){
  const expected=[original,corrected,measured,packed,solidGame,surfaceGame,carried,rung,outage,hinged,triggered,misty,cased,relayed,signalled,pulled,swung,mounted,restored,reaching,gaping,recessed,clearance,approach,approachC,statueReset,lampReset,listenerReset,listenerEars,heldReturn,stickReturn,exitTrial,exitPair,introGame,breakerGame,vanProposal].find(p=>p&&p.game===id);
  assert(expected,'Unknown control build: '+id);
  return expected;
}
// Read the triangle payload independently of the CLI which tests it.
export function surfaces(pkg,release){
  const {site,files,summary}=pkg,{solid}=release;
  eq(summary.game,release.game);
  assert(/^assets\/solid-[-\w]+\.bin$/.test(solid.file));
  const body=site.read('data/solid.bin'),head=JSON.parse(site.read('data/solid.json'));
  const {verts,tris,bytes,sha256}=head;
  assert([verts,tris].every(n=>Number.isSafeInteger(n)&&n>0));
  eq([body.length,bytes,sha(body),sha256],[12*(verts+tris),body.length,solid.sha,solid.sha]);
  const served=files.get(solid.file);
  eq([served.hash,served.type],[sha256,'application/octet-stream']);
  assert(served.b.equals(body));
  for(let j=0;j<12*verts;j+=4)assert(Number.isFinite(body.readFloatLE(j)));
  for(let j=12*verts;j<bytes;j+=4)assert(body.readUInt32LE(j)<verts);
  return {head,bytes:new Uint8Array(body)};
}
export function identity(i){
  const expected=pins(i.game);
  for(const k of ['game','tree','js','asset','manifest','files'])eq(i[k],expected[k],k);
  assert(i.version&&i.card);
}
export function inspectBuild(dir){
  const root=realpathSync(dir),dist=join(root,'dist');
  const read=p=>readFileSync(join(root,p));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const v=pins(git('rev-parse','HEAD'));
  if(v===original){
    const pkg=inspect(dir);
    eq([pkg.summary.manifest,pkg.summary.files,pkg.site.asset],[v.manifest,v.files,v.asset]);
    return pkg;
  }
  const clean=()=>{
    eq(git('rev-parse','HEAD'),v.game);eq(git('rev-parse','HEAD^{tree}'),v.tree);
    eq(git('status','--porcelain','-uall'),'');
    eq(realpathSync(dist),dist);
    const html=read('dist/index.html'),script=read('dist/'+v.asset);
    eq([sha(html),sha(script)],[v.html,v.js]);
    eq(html.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1],v.asset);
    eq(script.toString().split(v.game.slice(0,7)).length,2);
  };
  clean();
  const site={root,git,read,asset:v.asset,clean,load:p=>import(pathToFileURL(join(root,p)).href)};
  const files=new Map(),list=[];
  function visit(name=''){
    for(const item of readdirSync(join(dist,name),{withFileTypes:true})){
      const key=name+item.name;
      if(item.isDirectory())visit(key+'/');
      else{
        assert(item.isFile()&&media(key));
        const b=read('dist/'+key),hash=sha(b),type=media(key);
        files.set(key,{b,hash,type});list.push([key,b.length,hash,type]);
      }
    }
  }
  visit();list.sort(([a],[b])=>a<b?-1:a>b?1:0);
  eq([files.size,digest(list)],[v.files,v.manifest]);
  const summary={game:v.game,tree:v.tree,manifest:v.manifest,files:files.size};
  return {site,summary,files,list};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,...args]=process.argv.slice(2);
  assert(dir&&!args.length);
  const pkg=inspectBuild(dir);pkg.site.clean();
  console.log('Pinned controls build',pkg.summary);
}
