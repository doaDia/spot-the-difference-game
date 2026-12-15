# Lantern Lane — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/doaDia/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/doaDia/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A cozy spot-the-difference game built for the
[make.fun "Make the best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Two near-identical pictures sit side by side; a handful of sneaky changes hide
in the right-hand one. Click either picture where they differ — found
differences get a teal ring and a tick on both pictures, and the big counter
shows how many are still to find.

## The three scenes

1. **Night Market** — lanterns, market stalls, a rooftop cat and a moon that
   loses a bite. 7 differences.
2. **Harbor Dawn** — a fishing boat, a lighthouse and gulls at sunrise.
   7 differences.
3. **Garden Tea Party** — a teapot, a cake, tulips and a butterfly.
   8 differences.

Every scene is drawn twice from the same canvas code in one self-contained
`game/index.html`; the differences are small toggles flipped on the second
drawing, so the art is original and the game runs offline with no network
request and no library.

## How to play

- **Mouse:** click a difference on either picture.
- **Keyboard:** arrow keys move the golden ring, `Enter` marks, `Tab` switches
  picture, `H` asks for a hint.
- A found difference scores 120. A wrong click costs 25 points and 5 seconds.
  A hint pulses a golden ring around a hiding difference for 40 points.
- Finish a scene for a time bonus and a star rating, then move to the next.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or open `game/index.html` through any static file server. Node 22.18 or later
runs the hand-in program:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`
with the vendored make.fun library.

## Layout

- `game/index.html` — the whole game: scenes, HUD, sound, keyboard and mouse.
- `main.ts` — the hand-in program described above.
- `serve.ts` — a tiny static server for local play-testing.
- `screenshots/` — real renders of the game, cover first.
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
