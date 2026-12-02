# Star Catch — the agent builds a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/sendycrypto67-lgtm/post-x-agent-builds-a-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/sendycrypto67-lgtm/post-x-agent-builds-a-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt: *"Build me a tiny browser game — catch the falling stars. 60 seconds,
combos, make it juicy."* One AI agent session built **Star Catch** from it, filmed
the whole build, and posted the video on X.

**Star Catch** is a tiny browser game: move the paddle, catch the falling stars
before they hit the floor. Streak catches to build a combo multiplier up to x8.
Golden stars are worth 50. Miss a star and you lose a life and your combo.
Three lives, 60 seconds, and the sky gets faster the longer you survive.

## How to play

- **MOUSE / TOUCH** — move the paddle
- **← →** — move the paddle with the keyboard
- **R** — restart

Catch a star to score; catch them one after another to multiply the points.
A star that hits the floor costs a life (golden stars are free to miss).

## The video

The entry video shows the prompt, the agent writing this game, and the finished
game running — ending with make.fun's referral end card. Watch it on X:
the post is named in `POST.json`.

## Run it

Open `game.html` in any browser. No build step, no dependencies, no network.

`main.ts` (Node 22, standard library only) is the make.fun entry program: it
copies `POST.json` to `/output/POST.json`, where the gate reads the post's address.

## Bounty

[The agent builds a game from one prompt — $100, top 50 share](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
