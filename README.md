# One Pan, One Perfect Omelette

[![Competition](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Rank](https://make.fun/badge/Wahyupurnomoaji21/omelette-01-v2/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Reward](https://make.fun/badge/Wahyupurnomoaji21/omelette-01-v2/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

A make.fun bounty entry: one complete omelette recipe as plain text — the
classic French omelette, two eggs and fines herbes, cooked low and slow in
one pan and rolled while the centre is still creamy. Exact amounts, timed
steps with heat, two variation ideas, and three tips for an omelette that
stays silky and golden and never turns rubbery.

## The recipe

A classic French omelette: 2 eggs, cold butter, fines herbes (parsley,
chervil, tarragon), low heat, about 3 minutes. Variations: Comté-mushroom
and smoked salmon with crème fraîche.

## How it works

`main.ts` writes the complete recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`), after self-validating the competition gates: the entry
must be 1–1000 characters and contain the recipe name, the ingredients with
exact amounts, 5 numbered steps with times and heat, exactly 2 variations
and exactly 3 tips. It reads the file back to prove the write landed intact.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/omelette-01-v2-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
