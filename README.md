# Byte Golf: swap every adjacent pair on each line
[![make.fun · u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)](https://make.fun/competitions/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2?utm_source=github&utm_medium=readme&utm_campaign=byte-golf-swap-dec27)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/atu098/byte-golf-swap-dec27/rank.svg)](https://make.fun/competitions/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2?utm_source=github&utm_medium=readme&utm_campaign=byte-golf-swap-dec27)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/atu098/byte-golf-swap-dec27/reward.svg)](https://make.fun/competitions/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2?utm_source=github&utm_medium=readme&utm_campaign=byte-golf-swap-dec27)

## Draft notes
- Compressed size of every file counts, so these notes live in the README and main.ts keeps only one explaining line.
- The entry point is main.ts at the repository root, run by Node.js 22.
- First draft split on line feeds, spread each line into code points, and swapped neighbours in an explicit loop.
- That draft passed all five public examples byte for byte but carried more code than the task needs.
- The revision is one global replace: two captured characters that are not line feeds are written back reversed.
- A line feed can never be captured, so no pair reaches across a line and pairing restarts on every line.
- An odd last character cannot pair with the line feed after it, so the scan passes it and it stays in place.
- The u flag makes each capture one Unicode code point, so characters past U+FFFF swap whole, never in halves.
- Spaces, tabs, NUL, control characters and U+2028/U+2029 are ordinary characters here and all take part.
- Only the line feed ends a line; empty lines hold nothing to capture and pass through untouched anywhere.
- The single input file's name is taken from the directory listing, and the answer changes .in to .out.
- MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR are honoured for local grading, falling back to /input and /output.
- Whole words and spaces stay on purpose: ordinary JavaScript is predictable to the kit's compressed size model.
- A squeezed version can count more than a readable one, per the kit's own two-program comparison.
- The licence file is kept to two short lines for the same compressed-size reason.
- Checked byte for byte on ex1, ex2, p01, p02 and p03 from the kit examples.
- Also checked a hand-made case mixing emoji, U+2028, U+2029, NUL, tabs, odd lines and empty lines.
- No shell, no other language, no network: only node:fs reads the input and writes the answer.
