# TABUH GP — hit the called pelog notes in order: 12 circuits × 2 directions, 24 note pads, 16 items, 96 named corners, 144 medals

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/akhmadabid123-source/makefun-tabuh-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/akhmadabid123-source/makefun-tabuh-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

A kart racer where the racing line is a **gamelan melody**: 8 wayang
heroes (Arjuna, Bima, Srikandi, Gatotkaca, Semar, Petruk, Kresna,
Sinta) race instrument karts, and **24 bronze note pads** lie on every
circuit. The HUD calls the next pelog degree — hit pads in the called
order (1-2-3-5-6-7…) to stack tempo boost and combo; a wrong note
breaks the combo. Drift charges its own boost, released on exit.

Countable content, enumerated in the source: **12 circuits × 2
directions = 24 layouts** in **4 cups**, **96 named corners** (Saron
Sweep to Magelang Meander), **8 drivers/karts** with traded stats,
**16 item kinds** with comeback weighting (Gong Shockwave, Dalang's
Hand warp, Kenong Crown invincibility, banana-stem traps, keris
darts), **24 item boxes + 24 note pads per circuit**, **144 medals**.
Rubber-banded AI, minimap, standings tower, lap counter, synthesized
gamelan audio (metallophone notes, gong, kendang). No network, no
dependencies, no build step. WASD/arrows, SHIFT drift, SPACE item.

## Run
Serve `game/` with any static server: `python3 -m http.server -d game 8080`.
Hand-in (Node 22): `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Layout
- `game/js/data-tracks.js` — 12 circuits, 96 corners, 144 medals
- `game/js/data-karts.js` — 8 drivers, note pads, pelog sequence
- `game/js/data-items.js` — 16 items, comeback draw
- `game/js/track.js` — spline geometry, grid, pads, boxes
- `game/js/physics.js` — drift, boost, spin, grip
- `game/js/ai.js` — racing line, rubber-banding, item use
- `game/js/render.js` — circuit, karts, minimap
- `game/js/hud.js` — position, lap, item, next-note, standings
- `game/js/audio.js` — synthesized gamelan
- `game/js/game.js` — race director

MIT licensed. An original entry for the make.fun
["Make the best kart racer game"](https://make.fun/bounty/best-kart-racer-game-20261222-1600) bounty.
