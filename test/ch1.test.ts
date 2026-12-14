import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { chapters } from "../src/game.ts"
import { ch1 } from "../src/levels/ch1.ts"

const levels = [foxRun, ...ch1]

test("Chapter 1 has four distinct games", () => {
  assert.deepEqual(
    levels.map((level) => level.id),
    chapters[0],
  )
  assert.equal(new Set(levels.map((level) => level.title)).size, 4)
  assert.equal(new Set(levels.map((level) => level.color)).size, 4)
})

test("Chapter 1 practises each new key and only uses keys introduced so far", () => {
  let allowed = ""
  for (const [i, level] of levels.entries()) {
    const keys = ["fj", "dk", "sl", "a"][i]
    allowed += keys
    for (const text of [level.warmup, level.prompt]) {
      for (const key of keys) assert.ok(text.includes(key))
      for (const key of text) assert.ok(allowed.includes(key))
    }
    assert.ok(level.prompt.length >= 10 && level.prompt.length <= 30)
  }
})
