import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { empty, finish, parseProgress } from "../src/game.ts"
import { guide } from "../src/keyboard.ts"
import { levels } from "../src/levels/index.ts"

test("both decks guide every lesson character and practice letter", () => {
  assert.equal(new Set(levels.map((level) => level.id)).size, 24)
  const prompts = levels.map(({ warmup, prompt }) => warmup + prompt).join("")
  const letters = "abcdefghijklmnopqrstuvwxyz"
  for (const layout of ["US", "DE-CH"] as const) {
    for (const char of `${prompts}${letters}${letters.toUpperCase()} ,.`) {
      const info = guide(char, layout)
      assert.ok(info && Number.isInteger(info.target.finger), layout + char)
      assert.equal(!!info.shift, /[A-Z]/.test(char))
    }
  }
})

test("Swiss Y and Z trade hands and Shift keys", () => {
  for (const [ch, us] of [
    ["Y", "Z"],
    ["Z", "Y"],
  ]) {
    const info = guide(ch, "DE-CH")
    assert.equal(info?.target.x, guide(us)?.target.x)
    assert.equal(info?.finger, guide(us)?.finger)
    assert.equal(info?.shift, guide(us)?.shift)
  }
  assert.equal(guide("Y", "DE-CH")?.shiftTarget?.x, 1362.5)
  assert.equal(guide("Z", "DE-CH")?.shiftTarget?.x, 62.5)
})

test("Swiss symbol pairs use the same key and opposite Shift", () => {
  for (const pair of [
    "§°",
    "1+",
    '2"',
    "3*",
    "4ç",
    "5%",
    "6&",
    "7/",
    "8(",
    "9)",
    "0=",
    "'?",
    "^`",
    "üè",
    "¨!",
    "öé",
    "äà",
    "$£",
    "<>",
    ",;",
    ".:",
    "-_",
  ]) {
    const plain = guide(pair[0], "DE-CH")
    const shifted = guide(pair[1], "DE-CH")
    assert.ok(plain && shifted)
    assert.equal(plain.shift, "")
    assert.equal(shifted.key, pair[0])
    assert.equal(shifted.shift, plain.target.finger < 4 ? "RightShift" : "Shift")
  }
  assert.equal(guide("@", "DE-CH"), null)
})

test("layout survives scoring and save round trips, older saves use US", () => {
  const p = finish({ ...empty(), layout: "DE-CH" }, foxRun, 0, 123)
  assert.equal(parseProgress(JSON.stringify(p)).layout, "DE-CH")
  assert.deepEqual(parseProgress(JSON.stringify({ ...p, layout: undefined })), {
    ...p,
    layout: "US",
  })
})
