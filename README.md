[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Almost Alike

Compare two hand-drawn canvas illustrations of the same place, from a saffron kitchen to a clockwork toy shop. Look for changes in color, lettering, placement, and small objects. Find them before the clock runs out and build a streak for extra points.

## How to play

Choose any scene, or start in the kitchen to play all five in order. Mark the changed object in either picture. Each find earns 100 points plus 20 per prior consecutive find, up to 100 bonus points per find. A miss costs 25 points and three seconds and resets the streak. You get three hints per scene at 50 points each. A clear earns five points per displayed second left on the clock.

Each clear shows accuracy, best streak, time left, and one to three stars. Three stars require zero misses and at least 45% of the starting time. Two stars require at most two misses and at least 20% of the starting time. Every other clear earns one star.

| Control | Action |
| --- | --- |
| Click or tap | Mark a difference or choose a button |
| Arrows / Shift + arrows | Move the reticle / move in smaller steps |
| Tab | Switch pictures at the same position |
| Space | Mark at the reticle |
| H | Reveal a region on the original for 1.6 seconds |
| P / R / M | Pause or resume / restart the scene / toggle sound |
| 1–5 | Choose a scene from the title |
| Enter or N | Advance from a cleared scene |
| Esc | Return to scene select |

## Run locally

Run `node serve.ts` with Node 22 or newer and open `http://127.0.0.1:8080`. Pass `--port 8090` to use another port. The game uses built-in browser drawing and sound, so it plays offline after loading from the local server.

## Scenes

| Scene | Differences | Time | Setting |
| --- | ---: | ---: | --- |
| Saffron Kitchen | 5 | 100s | Patterned tiles, copper utensils, and paneled cupboards |
| Sunday Market | 6 | 110s | Striped awning, labeled fruit crates, and cobblestones |
| Apricot Harbor | 7 | 120s | Sailboats on shimmering water beside a weathered pier |
| Lantern Library | 8 | 130s | Gilt book spines, a patterned rug, and a moonlit roofline |
| Clockwork Toys | 9 | 140s | Display shelves, loose gears, and a miniature train |

## Source structure

- `game/index.html` hosts the responsive canvas.
- `config.js` defines the layout and scene order. `scene-art.js` draws reusable objects. `levels.js` paints the five scenes and defines the hit regions.
- `state.js` manages the clock, score, and progression. `input.js` handles controls. `audio.js` synthesizes cues.
- `render.js` draws the interface and feedback. `shots.js` stages the captures listed in `shots.json`. `main.js` ties the browser modules together.
- `serve.ts` runs the local server. `main.ts` writes the entry payload and dossier.

## Why this game works

Finds pop into glowing check rings on both pictures, with a short sparkle and the points earned. The library cover shows four finds and four remaining, with the counter, clock, and score still easy to read. The market capture shows three finds and the full stall sign. The harbor completion panel shows three stars and run stats below the pictures, leaving all seven finds in view.

The hit-detection check registered all 35 differences from each panel and confirmed that every hit region fits inside its picture. The four staged views were visually checked after offline rasterization from the game drawing code. Each JPEG is 1280 × 800 and under 240 KiB.
