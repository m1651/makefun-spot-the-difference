# Twin Lanterns — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/m1651/makefun-spot-the-difference/rank.svg)](https://make.fun/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/m1651/makefun-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game that plays offline in a desktop browser
from its own static files. Five hand-drawn canvas scenes — Dawn Garden,
Harbor at Dusk, the Cozy Kitchen, Moonlit Forest and the Orbital Greenhouse —
each shown as two near-identical pictures side by side. Click either picture
(or steer the lantern crosshair with the keyboard) to ring every difference
before the lantern timer runs out.

## Play

Serve `game/` with any static file server and open `index.html`, for example:

```sh
python3 -m http.server --directory game 8080
```

Then open the page in desktop Chrome. No network requests, no build step,
no external assets: every scene is drawn with canvas shapes and every sound
is a WebAudio oscillator.

## Controls

- Mouse: click either picture to mark a difference
- Arrow keys / WASD: move the crosshair, Tab switches picture
- Enter / Space: mark at the crosshair
- H: hint (limited), P: pause, R: restart, M: mute

Three difficulties (Relaxed, Classic, Sharp-eye) change the clock, the hint
allowance, the marking tolerance and the mistake penalty. Wrong marks cost
time and points; finishing a scene banks a time bonus and unlocks the next,
harder picture.

## Layout

- `game/index.html` — page shell and HUD
- `game/style.css` — presentation
- `game/src/paint.js` — canvas drawing helpers
- `game/src/scenes.js` — the five scenes and their difference lists
- `game/src/audio.js` — oscillator sound effects
- `game/src/game.js` — game state, input, timer, scoring
- `main.ts` — copies `game/` and `screenshots/` to the output directory and
  writes `dossier.json` with `vendor/makefun-game.ts`

Screenshot presets for review: `?shot=1` … `?shot=4` open mid-game scenes
with some differences already ringed.

MIT licensed; see `LICENSE`.
