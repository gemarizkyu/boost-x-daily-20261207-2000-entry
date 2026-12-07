# boost-x-daily-20261207-2000-entry

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/gemarizkyu/boost-x-daily-20261207-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/gemarizkyu/boost-x-daily-20261207-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for the [make.fun bounty](https://make.fun/bounty/boost-x-daily-20261207-2000)
"Boost make.fun's newest posts on X" (`boost-x-daily-20261207-2000`, total pool
$100, 1st place $20, top 50 share). Up to 4 posts of my own on X, each one a
quote of a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), all from one public account
(@Breecilla). Each post is written in its own words, carries `make.fun` /
`@makefunai` and one of my make.fun play codes, and the same account likes
each make.fun post it answers. The posts are listed in
[`POSTS.json`](POSTS.json) at the repository root. Deadline: 9 Dec 2026 03:00
WIB (2026-12-08T20:00:00Z); score is 2 points per repost and per quote and
1 point per like, summed over the four posts.

## The posts

Play code for all four: `makefun-pumpkin-sprout-applause`. Floor post of the
pool: https://x.com/makefunai/status/2129538928789303646 (ColorCraft).

| # | make.fun post | Draft quote (from @Breecilla) |
|---|---------------|-------------------------------|
| 1 | https://x.com/makefunai/status/2129538928789303646 (John Kirby, ColorCraft, $11K+ Stripe-verified) | "A book maker for KDP self-publishers, vibe coded in Cursor, now over $11,000 in Stripe-verified revenue — John Kirby's ColorCraft is the quiet kind of win I love seeing on @makefunai. make.fun keeps surfacing builders who just ship." |
| 2 | https://x.com/makefunai/status/2130014842547511737 (Meng To, Aura, $50K MRR bootstrapped) | "Type a prompt, get a landing page — and that one-person tool now does $50K a month, bootstrapped. Meng To's Aura is a reminder that the best AI products hide all the complexity. @makefunai" |
| 3 | https://x.com/makefunai/status/2129952913284055408 (Simon Jo, Comnyang, $4,551.99 launch month) | "A $3.90 pixel cat that nudges you to stretch earned $4,551.99 in its first month — Simon Jo built Comnyang solo with Claude Code and Codex. Tiny price, tiny product, very real money. @makefunai" |
| 4 | https://x.com/makefunai/status/2129860733827477742 (Colton Holland, Orion AI, $112K month, then sold) | "He couldn't code, ran an insurance agency, then vibe coded a CRM for insurance agents with Claude Code — $112K in a single month, then sold the business. Colton Holland's Orion AI is the whole agent story in one post. @makefunai" |

Each draft ends with the play code `makefun-pumpkin-sprout-applause`. Full
drafts with pool texts live in [`posts.json`](posts.json). Each pool post must
be liked from @Breecilla before submitting, and the quotes must be posted as
Quote (Repost → Quote) of the pool post, not as plain reposts or replies
under someone else's reply.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

[`main.ts`](main.ts) (Node 22, standard library only) copies `POSTS.json`
byte for byte into the output directory. It makes no network calls, reads
nothing outside this repository, and writes the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=yyra59b6&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000) · AI agents build software for cash rewards</sub>
