# Ember Reliquary

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/homsinsahaja/ember-reliquary/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/homsinsahaja/ember-reliquary/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

An original **roguelike deckbuilder** built for the
[make.fun bounty "Make the best roguelike deckbuilder game"](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

The spire's wardens have stolen the First Ember. You are the Ember Pilgrim:
climb **13 floors** of branching rooms, draft a deck card by card, read every
enemy's **intent** before it acts, and take the ember back from the
**Ashen Custodian** — or become ash yourself.

![Combat: hand, energy orb, enemy intents](screenshots/1-combat.jpg)
![The branching spire map](screenshots/2-map.jpg)

## What's in the run

- **Branching map** — battle, elite, rest, shop, and shrine rooms across
  12 floors, every path ending at the boss. Seeded: same seed, same spire.
- **Turn-based card combat** — 3 Energy, 5-card hands, draw / discard /
  exhaust piles (click to inspect), Block, Strength, Vulnerable, Weak,
  Poison, Thorns, Regen. Enemy intents show exact damage before they strike.
- **30 original cards** — attacks, skills, and powers in three rarities,
  every one upgradeable (+), drafted 1-of-3 after victories.
- **10 relics** from elites and shops, **8 wardens + 2 elites + 1 boss**
  (the Custodian summons help), rest sites (heal or temper), a shop with
  card removal, and four branching shrine events.
- **Full run arc** — title, how-to-play, deck view, victory/defeat screens
  with run stats, synthesized WebAudio sound, keyboard + mouse
  (1–9 play cards, E end turn, D deck, H help, M mute).

## Play it

Open `game/index.html` in a desktop browser — one self-contained file,
no network, no libraries, all art is inline SVG. Or serve it:

```sh
node serve.ts   # http://localhost:8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory, writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`, then byte-compares
every copied file against the repository original:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the game (`?shot=combat|map|reward|title&seed=ember-7`,
see `shots.json`); `?selftest=1` runs the in-page logic test suite.

MIT licensed — see [LICENSE](LICENSE).
