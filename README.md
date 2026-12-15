[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/QGYB/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Almost Alike

Compare two ink-and-color illustrations of the same place, from a saffron kitchen to a clockwork toy shop. A missing jar gives way to subtler changes in stripes, lettering, color, and placement as the rooms get busier. Find them before the clock runs out and build a streak for extra points.

## How to play

Choose any scene, or start in the kitchen to play all five in order. Mark the changed object in either picture. Each find earns 100 points plus 20 per prior consecutive find, up to 100 bonus points per find. A miss costs 25 points and three seconds and resets the streak. You get three hints per scene at 50 points each. A clear earns five points per displayed second left on the clock.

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

| Scene | Differences | Time |
| --- | ---: | ---: |
| Saffron Kitchen | 5 | 100s |
| Sunday Market | 6 | 110s |
| Apricot Harbor | 7 | 120s |
| Lantern Library | 8 | 130s |
| Clockwork Toys | 9 | 140s |

## Source structure

- `game/index.html` hosts the responsive canvas.
- `config.js` defines the layout and scene order. `scene-art.js` draws reusable objects. `levels.js` paints the five scenes and defines the hit regions.
- `state.js` manages the clock, score, and progression. `input.js` handles controls. `audio.js` synthesizes cues.
- `render.js` draws the interface and feedback. `shots.js` stages the captures listed in `shots.json`. `main.js` ties the browser modules together.
- `serve.ts` runs the local server. `main.ts` writes the entry payload and dossier.

## Why this game works

In browser playthroughs, all 35 differences registered, including a kitchen find made with the keyboard reticle on the twin. Both pictures mark the same location, and clicking a marked spot again leaves the score alone. A hint spends one charge and 50 points, shows only a broad region on the original, and ignores repeat presses while its pulse is active. In the library capture, the moon, jar, and cat are marked while five changes remain. The harbor completion banner sits below the pictures so all seven finds stay visible for comparison.
