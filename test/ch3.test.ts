import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { guide } from "../src/keyboard.ts"
import { ch3 } from "../src/levels/ch3.ts"

test("levels 5–8 have distinct ids, titles and deck colors", () => {
  assert.deepEqual(
    ch3.map((level) => level.id),
    [5, 6, 7, 8],
  )
  const levels = [foxRun, ...ch3]
  for (const field of ["id", "title", "color"] as const)
    assert.equal(new Set(levels.map((level) => level[field])).size, levels.length)
})

test("each lesson practices its new pair and the word review covers all learned keys", () => {
  let allowed = "asdfjkl"
  for (const [i, level] of ch3.entries()) {
    const pair = ["gh", "ei", "ru", ""][i]
    allowed += pair
    for (const text of [level.warmup, level.prompt]) {
      for (const key of text)
        assert.ok(allowed.includes(key) && guide(key), `${level.title} ${key}`)
      for (const key of pair) assert.ok(text.includes(key))
    }
    if (!pair) assert.deepEqual(new Set(level.prompt), new Set(allowed))
  }
})
