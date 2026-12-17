[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Masque999/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Masque999/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint: One Program, Perfect Output

A Node.js 22 standard-library program (`main.ts`) that cleans a JSON array.

## What it does

- Reads a JSON array of objects from **stdin**.
- Deduplicates by `id`, keeping the **first** occurrence (later duplicates,
  even with different data, are dropped).
- Sorts the remaining objects by numeric `id` **ascending** (negative ids
  sort before zero and positive ids).
- Writes the resulting JSON array to **stdout**, preserving all fields of
  each kept object.

Input is always valid JSON, every `id` is a safe integer, and an empty
array is allowed. Empty input is treated as an empty array.

## Usage

```sh
echo '[{"id":2,"name":"b"},{"id":1,"name":"a"},{"id":2,"name":"dup"}]' | node main.ts
# [{"id":1,"name":"a"},{"id":2,"name":"b"}]
```

## Approach

Stdin is collected chunk by chunk, parsed once, deduplicated in O(n) with a
`Set` of seen ids, then sorted in O(n log n) with a relational comparator
(exact for negative and extreme safe-integer ids). No dependencies.
