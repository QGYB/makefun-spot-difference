[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Almost Alike

Compare two original canvas illustrations of the same place. Look for 90 differences across ten scenes, from a saffron kitchen to a coral aquarium, and choose one of four ways to play.

## How to play

Choose a mode and any scene from the map. Mark the changed object in either picture. Each find starts at 100 points plus 20 per prior consecutive find, up to a 100-point streak bonus per find. A miss resets the streak. A hint costs 50 points. A clear adds five points per displayed second remaining, before the mode multiplier and rounding. The map remembers the best stars per scene and mode for the current browser session until reload.

| Mode | Clock | Hints | Find and clear rewards | Cost per miss | Route |
| --- | --- | ---: | ---: | --- | --- |
| Classic Hunt | Full | 3 | 1× | 25 points and 3s | Standard |
| Timed Blitz | Half | 1 | 2× | 25 points and 3s | Standard |
| No-Hint Expert | Full | 0 | 1.5× | 50 points and 6s | Standard |
| Daily Hunt | Full | 2 | 1× | 25 points and 3s | Shuffled from the UTC date |

Daily Hunt offers the same ten-scene order to everyone on the same UTC date. Enter starts at the first stop in the displayed route. After clearing a scene, advance to the next stop to carry your score forward.

Each clear shows accuracy, best streak, time left, and one to three stars. Three stars require zero misses and at least 45% of the starting time. Two stars require at most two misses and at least 20% of the starting time. Every other clear earns one star.

| Control | Action |
| --- | --- |
| Click or tap | Mark a difference or choose a button |
| Arrows / Shift + arrows | Move the reticle / move in smaller steps |
| Tab | Switch pictures at the same position |
| Space | Mark at the reticle |
| H | Reveal a region on the original for 1.6 seconds |
| P / R / M | Pause or resume / restart the scene / toggle sound |
| C / B / E / D | Choose Classic / Blitz / Expert / Daily on the map |
| 1–9 / 0 | Choose a scene by its displayed map key |
| Enter or N | Advance after a clear, or activate the current overlay action |
| Enter or Space on the map | Start the first scene in the selected route |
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

## Source structure

- `game/index.html` hosts the responsive canvas.
- `config.js` defines the layout, scenes, and mode rules. `scene-art.js` draws reusable objects. `levels.js` paints the original five scenes and routes all ten picture pairs. `collections.js` paints the five new scenes and defines their changed props.
- `state.js` manages the clock, score, and progression. `input.js` handles controls. `audio.js` synthesizes cues.
- `render.js` draws the interface and feedback. `shots.js` stages the captures listed in `shots.json`. `main.js` ties the browser modules together.
- `serve.ts` runs the local server. `main.ts` writes the entry payload and dossier.

## Why this game works

Finds pop into glowing check rings on both pictures, with a short sparkle and the points earned. The completion panel keeps both pictures visible while showing stars, accuracy, best streak, and time left.

The Coral Aquarium and Night Observatory captures each show five finds on both panels, with the scene number, mode, and remaining differences visible above the pictures. The Lantern Library result shows all eight matches, three stars, 100% accuracy, an eight-find streak, and 79 seconds left. The map capture shows all ten scene cards and four modes in one view.

The logic check found 90 unique, in-bounds hit regions. It registered every difference from both panels in all four modes, for 720 successful finds and 80 scene clears. An offline pixel comparison also isolated all 55 new visual changes and accounted for every changed pixel in the five new pairs. All four inspected JPEGs are 1280 × 800 and under 245 KiB. Local serving and Chrome startup were blocked in the verification environment, so the captures came from the game’s drawing code through an offline canvas adapter. Two local `main.ts` runs produced byte-identical output directories, including the dossiers.
