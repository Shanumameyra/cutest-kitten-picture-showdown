# Cutest Kitten Picture Showdown

![make.fun](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)
![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Shanumameyra/cutest-kitten-picture-showdown/rank.svg)
![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Shanumameyra/cutest-kitten-picture-showdown/reward.svg)

Entry for the [Cutest Kitten Picture Showdown](https://make.fun/competitions/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) bounty on make.fun.

## The picture

A tiny ginger kitten with soft fluffy fur and huge glossy amber eyes,
peeking out of a small woven basket lined with a cream knitted blanket,
tiny paws resting on the rim, head tilted slightly — warm golden window
light, simple uncluttered background. Charm first, craft second: the
cuteness lands in the first second, with no text in the image.

## How it works

`main.ts` (Node 22) is fully offline and deterministic: it copies the
AI-generated picture shipped in this repository (`kitten.png`,
896×896, under 1 MiB) byte-for-byte to `/output/entry.png`, and
verifies the result is a whole PNG within the 1 MiB gate.

```sh
node main.ts
# Wrote /output/entry.png (1008626 bytes)
```

## License

MIT — see [LICENSE](LICENSE).
