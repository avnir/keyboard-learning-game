import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { chapters, layouts } from "../src/game.ts"
import { guide } from "../src/keyboard.ts"
import { shift } from "../src/levels/shift.ts"

test("the final chapter has four distinct games", () => {
  const levels = [foxRun, ...shift]
  assert.deepEqual(
    shift.map((level) => level.id),
    chapters.at(-1),
  )
  assert.equal(new Set(levels.map((level) => level.title)).size, levels.length)
  assert.equal(new Set(levels.map((level) => level.color)).size, levels.length)
})

test("every keyboard layout can play each Shift round", () => {
  for (const level of shift) {
    for (const text of [level.warmup, level.prompt]) {
      assert.match(text, /^[a-zA-Z ,.]+$/)
      assert.match(text, /[A-Z]/)
      if (level.id <= 22) {
        assert.doesNotMatch(text, /[YZ]/)
        for (const layout of layouts)
          for (const letter of text.match(/[A-Z]/g) ?? [])
            assert.equal(guide(letter, layout)?.shift, level.id === 21 ? "Shift" : "RightShift")
      } else {
        assert.match(text, /, /)
        assert.match(text, /\. [A-Z]/)
        assert.ok(text.endsWith("."))
      }
    }
  }
  assert.equal(new Set(shift[3].prompt.toLowerCase().match(/[a-z]/g)).size, 26)
})
