[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Almost Alike

Compare two original canvas illustrations of the same place. Find 220 differences across 20 scenes in five modes, from a relaxed kitchen hunt to a race through a neon arcade.

## How to play

Choose a mode and any scene from the map. Mark the changed object in either picture. Each find starts at 100 points plus 20 per prior consecutive find, up to a 100-point streak bonus per find. A miss resets the streak. A hint costs 50 points. A clear adds five points per displayed second remaining, before the mode multiplier and rounding. The map remembers the best stars per scene and mode for the current browser session until reload.

| Mode | Clock | Hints | Find and clear rewards | Cost per miss | Route |
| --- | --- | ---: | ---: | --- | --- |
| Classic Hunt | Full | 3 | 1× | 25 points and 3s | Standard |
| Timed Blitz | Half | 1 | 2× | 25 points and 3s | Standard |
| No-Hint Expert | Full | 0 | 1.5× | 50 points and 6s | Standard |
| Daily Hunt | Full | 2 | 1× | 25 points and 3s | Shuffled from the UTC date |
| Three Strikes | Full | 1 | 2× | 25 points and 3s, third miss ends the attempt | Standard |

Daily Hunt offers the same 20-scene order to everyone on the same UTC date. Selecting a mode highlights its first stop. Start anywhere and advance after a clear to carry your score forward through the remaining stops. The clock, hints, streak and misses reset at each stop. Restart restores the score you brought into that scene.

Each clear shows accuracy, best streak, time left, and one to three stars. Three stars require zero misses and at least 45% of the starting time. Two stars require at most two misses and at least 20% of the starting time. Every other clear earns one star.

| Control | Action |
| --- | --- |
| Click or tap | Mark a difference or choose a button |
| Arrows / Shift + arrows | Move the reticle / move in smaller steps |
| Tab | Switch pictures at the same position |
| Space | Mark at the reticle |
| H | Reveal a region on the original for 1.6 seconds |
| P / R / M | Pause or resume / restart the scene / toggle sound |
| C / B / E / D / T | Choose Classic / Blitz / Expert / Daily / Three Strikes on the map |
| Arrows on the map | Move one stop left or right, or five stops up or down, wrapping around the route |
| Enter or N | Advance after a clear, or activate the current overlay action |
| Enter or Space on the map | Start the highlighted scene |
| Esc | Return to scene select |

## Run locally

Run `node serve.ts` with Node 22 or newer and open `http://127.0.0.1:8080`. Pass `--port 8090` to use another port. The game uses built-in browser drawing and sound, so it plays offline after loading from the local server.

## Scenes

| Scene | Differences | Full clock | Blitz | Setting |
| --- | ---: | ---: | ---: | --- |
| Saffron Kitchen | 5 | 100s | 50s | Patterned tiles, copper utensils, and paneled cupboards |
| Sunday Market | 6 | 110s | 55s | Striped awning, labeled fruit crates, and cobblestones |
| Apricot Harbor | 7 | 120s | 60s | Sailboats on shimmering water beside a weathered pier |
| Lantern Library | 8 | 130s | 65s | Gilt book spines, a patterned rug, and a moonlit roofline |
| Clockwork Toys | 9 | 140s | 70s | Display shelves, loose gears, and a miniature train |
| Botanical Glasshouse | 11 | 150s | 75s | Potted specimens and a butterfly among the greenhouse panes |
| Night Observatory | 11 | 150s | 75s | Telescopes and dials below a constellation window |
| Coral Aquarium | 11 | 150s | 75s | Coral specimens and fish in a lit reef tank |
| Wizard Apothecary | 11 | 150s | 75s | Sealed potions beneath an illuminated sigil |
| Alpine Bakery | 11 | 150s | 75s | Labeled breads and a window onto the snowy valley |
| Neon Arcade | 13 | 160s | 80s | Pixel aliens, joysticks and glowing cabinets |
| Desert Caravan | 13 | 160s | 80s | Three camels, domes and a woven rug |
| Pirate Cove | 13 | 160s | 80s | A three-masted ship, palms and treasure chests |
| Snowy Village Square | 13 | 160s | 80s | Festive lights, snowy roofs and decorated firs |
| Jungle Temple Ruins | 13 | 160s | 80s | Terraced stonework, carved pillars and flowers |
| Vintage Train Station | 13 | 160s | 80s | A steam train beneath a glass canopy |
| Rooftop Garden Party | 13 | 160s | 80s | Balloons and a tiered cake above the skyline |
| Deep-Sea Diving Bell | 13 | 160s | 80s | Brass portholes, bubbles and coral |
| Candy Workshop | 13 | 160s | 80s | Sweet jars, a gumball machine and a conveyor |
| Medieval Castle Hall | 13 | 160s | 80s | Stained glass, lanterns and a gilded throne |

## Source structure

- `game/index.html` hosts the responsive canvas.
- `config.js` defines the layout, scenes, and mode rules. `scene-art.js` draws reusable objects. `levels.js` paints the first five scenes and routes all 20 pairs. `collections.js` paints scenes 6–10. `expedition.js` draws scenes 11–20 and associates each changed prop with its hit region.
- `state.js` manages the clock, score, and progression. `input.js` handles controls. `audio.js` synthesizes cues.
- `render.js` draws the interface and feedback. `shots.js` stages the captures listed in `shots.json`. `main.js` ties the browser modules together.
- `serve.ts` runs the local server. `main.ts` writes the entry payload and dossier.

## Why this game works

Finds pop into glowing check rings on both pictures, with a short sparkle and the points earned. The completion panel keeps both pictures visible while showing stars, accuracy, best streak, and time left.

The Neon Arcade and Pirate Cove captures each show five matched pairs. At Vintage Train Station, all 13 matches stay visible alongside three stars, 100% accuracy, a 13-find streak and 92 seconds left. The map fits every scene and mode in one view.

The logic check registered all 220 unique, in-bounds differences from each picture in each mode, totaling 2,200 finds and 200 clears. It also started all 100 scene and mode combinations by keyboard and by pointer, checked the third-miss cutoff and confirmed that two times on the same UTC date produced the same Daily Hunt order.

Offline pixel comparisons found visible changes in all 130 new hit regions and none outside them. The local server and Chrome were blocked in the verification environment, so the four inspected 1280 × 800 JPEGs came from the game’s drawing commands through an offline canvas adapter. Each is under 245 KiB. Two independent builds produced byte-identical output, including the dossier.

