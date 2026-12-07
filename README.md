# EMBERLIGHT — 4 rooms · a keeper who remembers you · every object has a story

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/alie121/emberlight-point-and-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/alie121/emberlight-point-and-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An entry for the [make.fun best point-and-click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000) (https://make.fun/r/0p8fnd32).

A small story-driven point-and-click adventure. Wren, a letter-carrier, reaches
a tide-locked lighthouse island at dusk with one last undelivered letter —
sealed thirty years ago, addressed to Maren, the keeper. The lamp is dark, the
tide is turning, and the supply boat will not come back until the light burns.

## The story is the puzzle

Every puzzle step comes from the story, never from trying everything on
everything:

1. **Deliver the letter** to Maren in her cottage. She reads it — and remembers.
2. **Take the brass key** she offers in return, and **unlock the stairwell door**.
3. **Fetch the oil can** from the shelf halfway up the eighty-seven steps.
4. **Oil the lamp**, then **light it with a match** — and the beam turns again.

Maren is an NPC who remembers what you did: her dialogue changes after you
give her the letter, after you open the stairwell, after you carry her oil —
and she quotes your deeds back at you when you return.

## Rooms

- **The Dock** — low tide, a beached rowboat, a tide pool, the cottage path.
- **The Keeper's Cottage** — Maren by the fire, her brother's photograph, the
  locked stairwell door.
- **The Stairwell** — eighty-seven stone steps, a round window, the oil shelf.
- **The Lamp Room** — the great brass lamp, its lens, the crank, and the night sea.

## Controls

- **Click the ground** — Wren walks there.
- **Click a glowing hotspot** — look, talk, take, or go. The cursor says what
  will answer back: Look, Talk, Take, Go, Use.
- **Click an inventory item, then a hotspot** — use the item there.
- **Click / Space / Enter** — advance dialogue. **Esc** — put the item away.
  **1–4** — pick an inventory item.

No menus, no how-to-play screen: the island explains itself. Sounds are small
WebAudio tones, made in code, silent until your first click.

## Systems

- `src/systems/story-flags.js` — the game's memory: every deed, and the lines
  Maren quotes back from it.
- `src/systems/puzzle-chain.js` — the one story chain, its steps, and what each
  item does on each hotspot (wrong pairings answer in story, never with an error).
- `src/systems/save-state.js` — remembers a finished game in this browser.
- `src/scenes/` — one painter + hotspot list per room, over shared helpers in
  `paint-helpers.js`.
- `src/entities/` — Wren (walk + silhouette) and Maren (draw + memory dialogue).
- `src/ui/` — dialogue panel, inventory strip, hotspot glow + custom cursor, HUD.
- `src/shots.js` — the four deterministic staged screenshots (`?shot=1..4`):
  the cover, Maren remembering, oil pouring, the lamp lit.
- `src/render.js`, `src/input.js`, `src/main.js` — one frame, input into
  actions, state + loop.

## Play it

```
node serve.ts        # game/ on http://localhost:8080
```

Screenshots live in `screenshots/` (see `shots.json` for the staged queries).
Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Screenshots

1. `1-cover.jpg` — the cottage: Wren and Maren, three glowing hotspots, a
   dialogue line, and two objects in the inventory strip.
2. `2-maren-remembers.jpg` — close-up: Maren quotes the player's deed back.
3. `3-pouring-oil.jpg` — the puzzle mid-action: oil pouring into the lamp.
4. `4-the-lamp-is-lit.jpg` — the ending: the lamp room lit, the beam sweeping.
