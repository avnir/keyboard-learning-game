import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { guide } from "../src/keyboard.ts"
import { ch6 } from "../src/levels/ch6.ts"

test("word games have unique ids, titles and colors", () => {
  assert.deepEqual(
    ch6.map((level) => level.id),
    [17, 18, 19, 20],
  )
  const levels = [foxRun, ...ch6]
  for (const field of ["title", "color"] as const)
    assert.equal(new Set(levels.map((level) => level[field])).size, levels.length)
})

for (const level of ch6) {
  test(`${level.title} uses only taught keys`, () => {
    for (const text of [level.warmup, level.prompt]) {
      assert.match(text, level.id < 19 ? /^[a-z ]+$/ : /^[a-z ,.]+$/)
      assert.ok(text.includes(" "))
      for (const key of text) assert.equal(guide(key)?.shift, "")
    }
  })
}
