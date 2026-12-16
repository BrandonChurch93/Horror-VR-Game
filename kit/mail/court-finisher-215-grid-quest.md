# The 152-place grid on the Quest setting, flashlight on (MEASURED on ae537d3, tools/measure.mjs --same --grid --tier quest)

ae537d3 is the tip before its commit message was put right; the tip of the bundle, 7253a41, has the same tree (cd346d08d6990c838d0407ec6fc26dd4ee49ab3f, MEASURED with git rev-parse).

- Joined against every part drawn by itself: the same picture byte for byte at 152 of 152 places; differ: 0.
- What is behind walls left out against everything drawn: the same byte for byte at 144 of 152; the others below.

| place | bytes that differ | the tool's word |
|---|---|---|
| hall0/w | 2 | drawn through a wall: 2 bytes in 1 pixels, a far thing behind a wall that stands first on every line of sight |
| hall0/n | 3 | drawn through a wall: 3 bytes in 1 pixels, a far thing behind a wall that stands first on every line of sight |
| sculpture0/n | 3 | drawn through a wall: 3 bytes in 1 pixels, a far thing behind a wall that stands first on every line of sight |
| lobby0/n | 3 | drawn through a wall: 3 bytes in 1 pixels, a far thing behind a wall that stands first on every line of sight |
| D5b/away | 3 | drawn through a wall: 3 bytes in 1 pixels, a far thing behind a wall that stands first on every line of sight |
| D8b/away | 3632 | differs otherwise (the line at D8b, piece 485-1, awaiting the ruling) |
| D16a/away | 3 | drawn through a wall: 3 bytes in 1 pixels, a far thing behind a wall that stands first on every line of sight |
| D16b/through | 105 | drawn through a wall: 105 bytes in 35 pixels, a far thing behind a wall that stands first on every line of sight |

## Every place

| place | calls | calls with every part by itself | shadow calls | shadow calls apart | joined meshes in the picture | in the shadow maps | bytes that differ, walls | bytes that differ, joined |
|---|---|---|---|---|---|---|---|---|
| dock0/e | 69 | 83 | 21 | 32 | 0 | 7 | 0 | 0 |
| dock0/w | 30 | 35 | 9 | 13 | 0 | 7 | 0 | 0 |
| dock0/s | 43 | 50 | 13 | 18 | 0 | 7 | 0 | 0 |
| dock0/n | 29 | 34 | 7 | 11 | 0 | 7 | 0 | 0 |
| storage0/e | 62 | 76 | 19 | 30 | 0 | 7 | 0 | 0 |
| storage0/w | 40 | 47 | 12 | 18 | 0 | 7 | 0 | 0 |
| storage0/s | 42 | 49 | 13 | 18 | 0 | 7 | 0 | 0 |
| storage0/n | 32 | 36 | 10 | 14 | 0 | 7 | 0 | 0 |
| workshop0/e | 48 | 57 | 13 | 21 | 0 | 7 | 0 | 0 |
| workshop0/w | 59 | 70 | 17 | 26 | 0 | 7 | 0 | 0 |
| workshop0/s | 46 | 53 | 13 | 18 | 0 | 7 | 0 | 0 |
| workshop0/n | 41 | 45 | 10 | 14 | 0 | 7 | 0 | 0 |
| staff0/e | 36 | 42 | 11 | 17 | 0 | 7 | 0 | 0 |
| staff0/w | 67 | 81 | 18 | 29 | 0 | 7 | 0 | 0 |
| staff0/s | 44 | 52 | 10 | 15 | 0 | 7 | 0 | 0 |
| staff0/n | 38 | 42 | 8 | 12 | 0 | 7 | 0 | 0 |
| plant0/e | 25 | 28 | 7 | 10 | 0 | 7 | 0 | 0 |
| plant0/w | 76 | 89 | 23 | 33 | 0 | 7 | 0 | 0 |
| plant0/s | 40 | 46 | 10 | 14 | 0 | 7 | 0 | 0 |
| plant0/n | 25 | 28 | 5 | 8 | 0 | 7 | 0 | 0 |
| corridor0/e | 62 | 77 | 17 | 28 | 0 | 11 | 0 | 0 |
| corridor0/w | 57 | 69 | 16 | 25 | 0 | 11 | 0 | 0 |
| corridor0/s | 56 | 65 | 16 | 20 | 0 | 11 | 0 | 0 |
| corridor0/n | 50 | 57 | 12 | 18 | 0 | 11 | 0 | 0 |
| armour0/e | 64 | 80 | 14 | 25 | 0 | 6 | 0 | 0 |
| armour0/w | 41 | 47 | 8 | 12 | 0 | 6 | 0 | 0 |
| armour0/s | 57 | 76 | 13 | 29 | 0 | 6 | 0 | 0 |
| armour0/n | 34 | 41 | 9 | 13 | 0 | 6 | 0 | 0 |
| hall0/e | 45 | 54 | 13 | 19 | 0 | 7 | 0 | 0 |
| hall0/w | 53 | 61 | 14 | 19 | 0 | 7 | 2 | 0 |
| hall0/s | 52 | 63 | 15 | 21 | 0 | 7 | 0 | 0 |
| hall0/n | 36 | 41 | 12 | 15 | 0 | 7 | 3 | 0 |
| antiq0/e | 37 | 43 | 9 | 14 | 0 | 7 | 0 | 0 |
| antiq0/w | 62 | 73 | 19 | 26 | 0 | 7 | 0 | 0 |
| antiq0/s | 43 | 53 | 12 | 19 | 0 | 7 | 0 | 0 |
| antiq0/n | 33 | 39 | 9 | 13 | 0 | 7 | 0 | 0 |
| sculpture0/e | 100 | 131 | 23 | 46 | 2 | 12 | 0 | 0 |
| sculpture0/w | 47 | 61 | 13 | 26 | 2 | 12 | 0 | 0 |
| sculpture0/s | 35 | 48 | 7 | 20 | 2 | 12 | 0 | 0 |
| sculpture0/n | 66 | 91 | 16 | 36 | 2 | 12 | 3 | 0 |
| lobby0/e | 59 | 75 | 16 | 28 | 2 | 12 | 0 | 0 |
| lobby0/w | 81 | 114 | 21 | 45 | 2 | 12 | 0 | 0 |
| lobby0/s | 58 | 67 | 14 | 20 | 2 | 12 | 0 | 0 |
| lobby0/n | 48 | 56 | 13 | 17 | 2 | 12 | 3 | 0 |
| lobby1/e | 49 | 61 | 14 | 23 | 0 | 8 | 0 | 0 |
| lobby1/w | 71 | 95 | 19 | 37 | 0 | 8 | 0 | 0 |
| lobby1/s | 33 | 37 | 10 | 13 | 0 | 8 | 0 | 0 |
| lobby1/n | 55 | 61 | 14 | 18 | 0 | 8 | 0 | 0 |
| office0/e | 63 | 81 | 17 | 29 | 2 | 11 | 0 | 0 |
| office0/w | 75 | 102 | 20 | 41 | 2 | 11 | 0 | 0 |
| office0/s | 34 | 37 | 9 | 12 | 2 | 11 | 0 | 0 |
| office0/n | 57 | 75 | 12 | 23 | 2 | 11 | 0 | 0 |
| rest0/e | 47 | 57 | 12 | 20 | 2 | 11 | 0 | 0 |
| rest0/w | 81 | 113 | 22 | 46 | 2 | 11 | 0 | 0 |
| rest0/s | 31 | 34 | 9 | 12 | 2 | 11 | 0 | 0 |
| rest0/n | 44 | 54 | 11 | 18 | 2 | 11 | 0 | 0 |
| paintings0/e | 33 | 36 | 8 | 10 | 2 | 12 | 0 | 0 |
| paintings0/w | 99 | 135 | 23 | 50 | 2 | 12 | 0 | 0 |
| paintings0/s | 21 | 26 | 6 | 10 | 2 | 12 | 0 | 0 |
| paintings0/n | 46 | 56 | 11 | 18 | 2 | 12 | 0 | 0 |
| D1a/through | 46 | 56 | 14 | 21 | 0 | 5 | 0 | 0 |
| D1a/away | 31 | 36 | 7 | 11 | 0 | 5 | 0 | 0 |
| D1b/through | 36 | 43 | 9 | 15 | 0 | 11 | 0 | 0 |
| D1b/away | 53 | 63 | 15 | 21 | 0 | 11 | 0 | 0 |
| D2a/through | 50 | 61 | 14 | 21 | 0 | 8 | 0 | 0 |
| D2a/away | 42 | 48 | 11 | 16 | 0 | 8 | 0 | 0 |
| D2b/through | 45 | 52 | 11 | 16 | 0 | 10 | 0 | 0 |
| D2b/away | 49 | 58 | 14 | 20 | 0 | 10 | 0 | 0 |
| D3a/through | 47 | 57 | 11 | 17 | 0 | 8 | 0 | 0 |
| D3a/away | 49 | 55 | 14 | 19 | 0 | 8 | 0 | 0 |
| D3b/through | 54 | 62 | 15 | 22 | 0 | 10 | 0 | 0 |
| D3b/away | 46 | 55 | 11 | 17 | 0 | 10 | 0 | 0 |
| D4a/through | 46 | 55 | 11 | 17 | 0 | 7 | 0 | 0 |
| D4a/away | 41 | 47 | 10 | 16 | 0 | 7 | 0 | 0 |
| D4b/through | 52 | 59 | 14 | 20 | 0 | 10 | 0 | 0 |
| D4b/away | 45 | 53 | 11 | 16 | 0 | 10 | 0 | 0 |
| D5a/through | 53 | 64 | 13 | 20 | 0 | 7 | 0 | 0 |
| D5a/away | 31 | 35 | 7 | 11 | 0 | 7 | 0 | 0 |
| D5b/through | 38 | 42 | 9 | 13 | 0 | 11 | 0 | 0 |
| D5b/away | 52 | 62 | 13 | 19 | 0 | 11 | 3 | 0 |
| D6a/through | 69 | 85 | 21 | 34 | 0 | 7 | 0 | 0 |
| D6a/away | 34 | 39 | 10 | 14 | 0 | 7 | 0 | 0 |
| D6b/through | 35 | 42 | 10 | 16 | 0 | 7 | 0 | 0 |
| D6b/away | 67 | 82 | 21 | 33 | 0 | 7 | 0 | 0 |
| D7a/through | 57 | 69 | 17 | 27 | 0 | 7 | 0 | 0 |
| D7a/away | 55 | 65 | 16 | 24 | 0 | 7 | 0 | 0 |
| D7b/through | 56 | 67 | 16 | 25 | 0 | 7 | 0 | 0 |
| D7b/away | 55 | 66 | 17 | 26 | 0 | 7 | 0 | 0 |
| D8a/through | 41 | 49 | 12 | 19 | 0 | 7 | 0 | 0 |
| D8a/away | 64 | 76 | 19 | 29 | 0 | 7 | 0 | 0 |
| D8b/through | 64 | 77 | 18 | 29 | 0 | 7 | 0 | 0 |
| D8b/away | 41 | 48 | 12 | 19 | 0 | 7 | 3632 | 0 |
| D9a/through | 32 | 36 | 9 | 13 | 0 | 7 | 0 | 0 |
| D9a/away | 76 | 91 | 24 | 36 | 0 | 7 | 0 | 0 |
| D9b/through | 76 | 91 | 24 | 36 | 0 | 7 | 0 | 0 |
| D9b/away | 30 | 34 | 9 | 13 | 0 | 7 | 0 | 0 |
| D10a/through | 70 | 95 | 15 | 35 | 0 | 10 | 0 | 0 |
| D10a/away | 37 | 46 | 9 | 17 | 0 | 10 | 0 | 0 |
| D10b/through | 36 | 44 | 9 | 15 | 0 | 6 | 0 | 0 |
| D10b/away | 70 | 93 | 16 | 34 | 0 | 6 | 0 | 0 |
| D11a/through | 55 | 64 | 16 | 20 | 0 | 11 | 0 | 0 |
| D11a/away | 51 | 59 | 13 | 19 | 0 | 11 | 0 | 0 |
| D11b/through | 48 | 56 | 14 | 20 | 0 | 8 | 0 | 0 |
| D11b/away | 55 | 64 | 16 | 20 | 0 | 8 | 0 | 0 |
| D12a/through | 58 | 72 | 15 | 24 | 0 | 12 | 0 | 0 |
| D12a/away | 45 | 52 | 9 | 16 | 0 | 12 | 0 | 0 |
| D12b/through | 41 | 51 | 10 | 18 | 0 | 11 | 0 | 0 |
| D12b/away | 74 | 90 | 14 | 23 | 0 | 11 | 0 | 0 |
| D13a/through | 60 | 73 | 14 | 23 | 0 | 9 | 0 | 0 |
| D13a/away | 63 | 77 | 11 | 23 | 0 | 9 | 0 | 0 |
| D13b/through | 65 | 84 | 12 | 28 | 0 | 8 | 0 | 0 |
| D13b/away | 51 | 62 | 13 | 21 | 0 | 8 | 0 | 0 |
| D14a/through | 52 | 63 | 12 | 20 | 0 | 11 | 0 | 0 |
| D14a/away | 79 | 105 | 16 | 35 | 0 | 11 | 0 | 0 |
| D14b/through | 83 | 111 | 19 | 39 | 0 | 11 | 0 | 0 |
| D14b/away | 51 | 60 | 12 | 19 | 0 | 11 | 0 | 0 |
| D15a/through | 67 | 85 | 13 | 28 | 2 | 10 | 0 | 0 |
| D15a/away | 53 | 72 | 12 | 28 | 2 | 10 | 0 | 0 |
| D15b/through | 57 | 76 | 12 | 28 | 2 | 10 | 0 | 0 |
| D15b/away | 52 | 68 | 9 | 24 | 2 | 10 | 0 | 0 |
| D16a/through | 68 | 81 | 14 | 22 | 0 | 12 | 0 | 0 |
| D16a/away | 53 | 61 | 13 | 17 | 0 | 12 | 3 | 0 |
| D16b/through | 53 | 61 | 13 | 17 | 2 | 13 | 105 | 0 |
| D16b/away | 62 | 74 | 14 | 21 | 2 | 13 | 0 | 0 |
| D17a/through | 44 | 53 | 9 | 15 | 0 | 10 | 0 | 0 |
| D17a/away | 44 | 53 | 11 | 17 | 0 | 10 | 0 | 0 |
| D17b/through | 45 | 55 | 11 | 18 | 2 | 11 | 0 | 0 |
| D17b/away | 38 | 46 | 8 | 14 | 2 | 11 | 0 | 0 |
| D18a/through | 73 | 98 | 17 | 36 | 2 | 11 | 0 | 0 |
| D18a/away | 67 | 89 | 19 | 38 | 2 | 11 | 0 | 0 |
| D18b/through | 72 | 94 | 20 | 39 | 2 | 11 | 0 | 0 |
| D18b/away | 68 | 88 | 17 | 31 | 2 | 11 | 0 | 0 |
| D19a/through | 46 | 56 | 13 | 21 | 2 | 10 | 0 | 0 |
| D19a/away | 81 | 111 | 22 | 44 | 2 | 10 | 0 | 0 |
| D19b/through | 88 | 121 | 23 | 48 | 2 | 11 | 0 | 0 |
| D19b/away | 42 | 49 | 13 | 19 | 2 | 11 | 0 | 0 |
| D20a/through | 74 | 99 | 18 | 37 | 2 | 11 | 0 | 0 |
| D20a/away | 65 | 82 | 15 | 29 | 2 | 11 | 0 | 0 |
| D20b/through | 77 | 96 | 19 | 35 | 2 | 11 | 0 | 0 |
| D20b/away | 67 | 87 | 18 | 32 | 2 | 11 | 0 | 0 |
| D21a/through | 59 | 74 | 15 | 27 | 0 | 9 | 0 | 0 |
| D21a/away | 61 | 80 | 17 | 32 | 0 | 9 | 0 | 0 |
| D21b/through | 66 | 90 | 17 | 35 | 0 | 10 | 0 | 0 |
| D21b/away | 61 | 77 | 17 | 29 | 0 | 10 | 0 | 0 |
| D22a/through | 49 | 60 | 14 | 22 | 2 | 10 | 0 | 0 |
| D22a/away | 85 | 118 | 23 | 47 | 2 | 10 | 0 | 0 |
| D22b/through | 80 | 112 | 21 | 45 | 2 | 9 | 0 | 0 |
| D22b/away | 42 | 49 | 12 | 18 | 2 | 9 | 0 | 0 |
| D23a/through | 47 | 57 | 12 | 20 | 2 | 11 | 0 | 0 |
| D23a/away | 84 | 116 | 23 | 47 | 2 | 11 | 0 | 0 |
| D23b/through | 72 | 96 | 19 | 38 | 0 | 9 | 0 | 0 |
| D23b/away | 40 | 46 | 11 | 16 | 0 | 9 | 0 | 0 |
