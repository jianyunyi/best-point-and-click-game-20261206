# The Clockwork Widow

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/jianyunyi/best-point-and-click-game-20261206/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/jianyunyi/best-point-and-click-game-20261206/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

At Brindlemere Point, a storm is coming and the lighthouse has stopped. Pell,
a keeper's apprentice, finds a clockwork widow who has spent forty years
keeping more than a light alive. Read Tobias's last words, repair the heart
of the tower, and decide what to say to someone afraid of becoming unnecessary.

An original, mouse-driven adventure in two hand-drawn procedural rooms. Four
connected puzzles, a growing conversation, and a widow who remembers how you
treated her. All artwork is drawn by the game; it needs no assets or network.

Built for the make.fun bounty [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

## Play

Run `node serve.ts`, then open <http://localhost:8080>.

- Click the floor to walk. Click an object to approach and inspect it.
- Click an inventory item, then a scene object to use it. One click queues
  the interaction even while Pell is walking.
- Click the Logbook to read it. Click Agatha to choose a conversation topic.
- Click outside a conversation, choose **End conversation**, or press **Esc**
  to close it. Esc also cancels a selected inventory item.
- The ending offers **Play again** and a chance to revisit Agatha.

## Reproducible views and hand-in

`shots.json` lists the three 1280 × 720 views for the later real-browser
capture step. `?shot=start&seed=1`, `?shot=play&seed=1`, and `?shot=end&seed=1`
stage the cover, dialogue choice, and restored light with a frozen animation
clock. The same states are available through
`debugSetState('screenshot1' | 'screenshot2' | 'screenshot3')` in the console.

`screenshots/` is intentionally left empty until capture runs. After capture,
run `MAKEFUN_OUTPUT_DIR=out node main.ts` to copy the game and images and
write the canonical dossier with the unchanged make.fun library. The library
requires captured images; packaging without them reports that they are missing.

MIT licensed. Classic browser scripts; no bundler or build step.

## Checks

Run `node --test tests/` for the puzzle, inventory, movement, and dialogue
regressions. The 16 tests exercise the real classic scripts in a Node VM.

Browser verification covered both kind and blunt routes, using an item while
already walking, returning to Agatha after the ending, and resetting the visit.
All three staged views produced identical canvas hashes across reloads, with
no console errors or external requests. The hand-in was checked against the
canonical dossier builder using temporary real browser renders in ignored
`out/`; the repository's `screenshots/` remains empty for the capture step.
