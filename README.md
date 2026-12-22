# Ember Isle Karts 🏁🌋

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/competitions/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/feriyansyahlubis/kart-racer-game-20261222/rank.svg)](https://make.fun/competitions/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/feriyansyahlubis/kart-racer-game-20261222/reward.svg)](https://make.fun/competitions/best-kart-racer-game-20261222-1600)

**Volcano kart racing at golden hour.** Eight karts line up on a tropical
island circuit under a smoking volcano. Grab golden item crates, drift
through the bends for boost flames, dodge oil slicks and homing ember
rockets, and cross the checkered finish first after 3 laps.

## How to play

Open `game/index.html` in any browser — one static file, fully offline,
no build step, no libraries. All art is drawn in code, all sound is
synthesized with WebAudio.

| Control | Action |
|---|---|
| ↑ / W | Accelerate |
| ← → / A D | Steer |
| ↓ / S | Brake |
| SHIFT / X | Hold + steer to **drift**, release for a boost (blue sparks → orange = bigger boost) |
| SPACE / C | Use item |
| Mouse / touch | Hold to drive, move to steer |
| P / ESC | Pause |
| M | Mute |

## Features

- **8-kart grid start** with 3-2-1-GO countdown — you start 6th, earn the win
- **3 tracks, one cup**: Ember Coast (sunset beach), Palm Canyon, Volcano Ring —
  cup points, standings table, champion screen; or jump into a single race
- **5 items** from golden crates: 🌶 Chili Turbo, 🚀 Ember Rocket (homing),
  ✦ Oil Slick, 🫧 Bubble Shield, 🧲 Coin Magnet — trailing racers draw stronger items
- **Drift-boosts**, boost pads, coin score, off-track slowdown, kart bumping,
  and a brief post-spin grace bubble so one hit can't chain into the next
- **AI rivals** (Mango, Pepper, Tiki, Coral, Breeze, Kiwi, Plum) with racing
  lines, item use, and gentle rubber-banding — competitive but beatable
- **Big readable HUD**: lap counter, position, live standings, minimap with
  every kart, speedometer, item slot, race timer + best lap
- Juice: particles, screen shake, hit-stop, speed lines, confetti, animated
  banners, engine + music + SFX synth, kart color picker, best laps saved

## Layout

- `game/index.html` — the whole game (vanilla JS + canvas + WebAudio)
- `screenshots/` — real renders of the game
- `main.ts` + `vendor/makefun-game.ts` — make.fun dossier builder (Node 22)

## License

MIT — see `LICENSE`.
