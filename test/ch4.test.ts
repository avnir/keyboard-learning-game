import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { ch4 } from "../src/levels/ch4.ts"

test("levels 9–12 have unique names and use only familiar letters plus the new pair", () => {
  assert.deepEqual(
    ch4.map((level) => level.id),
    [9, 10, 11, 12],
  )
  const levels = [foxRun, ...ch4]
  assert.equal(new Set(levels.map((level) => level.title)).size, levels.length)
  let allowed = "asdfghjkleiru"
  for (const [i, level] of ch4.entries()) {
    const pair = ["ty", "wo", "qp", ""][i]
    allowed += pair
    for (const text of [level.warmup, level.prompt]) {
      assert.ok(text.length > 0)
      for (const key of text) assert.ok(allowed.includes(key), `${level.title} uses ${key}`)
      for (const key of pair) assert.ok(text.includes(key))
      if (level.id === 12) assert.equal(text.length % 4, 0)
    }
  }
})
