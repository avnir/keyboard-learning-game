import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { guide } from "../src/keyboard.ts"
import { ch5 } from "../src/levels/ch5.ts"

test("levels 13–16 have unique names and introduce only the planned keys", () => {
  assert.deepEqual(
    ch5.map((level) => level.id),
    [13, 14, 15, 16],
  )
  assert.equal(new Set([foxRun, ...ch5].map((level) => level.title)).size, 5)
  let allowed = "asdfghjklqwertyuiop"
  for (const [i, level] of ch5.entries()) {
    const keys = ["cm,", "vn", "x.", "zb"][i]
    allowed += keys
    for (const text of [level.warmup, level.prompt]) {
      for (const key of keys) assert.ok(text.includes(key), key)
      for (const key of text) assert.ok(allowed.includes(key) && guide(key), key)
    }
  }
})
