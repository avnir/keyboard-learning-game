import assert from "node:assert/strict"
import test from "node:test"
import { levels } from "../src/levels/index.ts"

test("every level title is unique", () => {
  const titles = levels.map((level) => level.title)
  const repeated = titles.filter((title, index) => titles.indexOf(title) !== index)
  assert.deepEqual(repeated, [])
})
