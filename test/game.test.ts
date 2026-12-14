import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import {
  accuracy,
  attempt,
  badges,
  chapters,
  empty,
  finish,
  glyph,
  parseProgress,
  unlocked,
} from "../src/game.ts"
import { guide } from "../src/keyboard.ts"

test("the demo starts on the home keys and accepts corrections", () => {
  let hits = 0
  for (const key of ["Shift", "j", ...foxRun.warmup]) {
    if (attempt(foxRun.warmup, hits, key)) hits++
  }
  assert.equal(hits, foxRun.warmup.length)
  assert.equal(attempt("F", 0, "f"), false)
  assert.equal(attempt("F", 0, "F"), true)
  assert.equal(attempt("F", 1, "F"), null)
})

test("every printable US key has a guide, with the opposite Shift for capitals", () => {
  for (let n = 32; n <= 126; n++) assert.ok(guide(String.fromCharCode(n)))
  assert.equal(guide("f")?.finger, "Left index")
  assert.equal(guide("j")?.finger, "Right index")
  assert.equal(guide("F")?.shift, "RightShift")
  assert.equal(guide("?")?.shift, "Shift")
  assert.equal(guide(" ")?.finger, "Right thumb")
  assert.equal(guide("Tab"), null)
})

test("four different finishes unlock each next chapter even with slips", () => {
  let p = empty()
  for (const chapter of chapters) {
    for (const id of chapter) {
      assert.ok(unlocked(id, p.stars))
      assert.ok(!unlocked(chapter[0] + 4, p.stars))
      p = finish(p, { ...foxRun, id }, 1, 1000)
    }
  }
  assert.deepEqual(
    badges(p).map((b) => b[2]),
    [true, false, true, true],
  )
  assert.equal(unlocked(25, p.stars), false)
  assert.deepEqual(parseProgress(JSON.stringify(p)), p)
})

test("replays count once, best ten rank accuracy before time", () => {
  let p = empty()
  for (let i = 12; i > 0; i--) p = finish(p, foxRun, 1, i * 1000)
  p = finish(p, foxRun, 0, 15000)
  assert.deepEqual(p.stars, [1])
  assert.equal(p.scores.length, 10)
  assert.equal(p.scores[0].ms, 15000)
  assert.equal(p.scores[1].ms, 1000)
  assert.ok(badges(p)[1][2])
})

test("imports reject invalid saves and strip unrelated data", () => {
  const save = finish(empty(), foxRun, 1, 4000)
  for (const data of [
    null,
    {},
    { ...save, version: 2 },
    { ...save, stars: [1, 1] },
    { ...save, stars: [1, 5] },
    { ...save, scores: [{ level: 1, accuracy: 101, ms: 20 }] },
    { ...save, scores: [{ level: 2, accuracy: 10, ms: 20 }] },
  ]) {
    assert.throws(() => parseProgress(JSON.stringify(data)))
  }
  assert.deepEqual(parseProgress(JSON.stringify({ ...save, name: "extra" })), save)
})

test("prompt tiles keep the case the child must type, and show space as a glyph", () => {
  assert.deepEqual([..."Ff j"].map(glyph), ["F", "f", "␣", "j"])
})

test("accuracy is the floored share of correct keys", () => {
  assert.equal(accuracy(10, 0), 100)
  assert.equal(accuracy(2, 1), 66)
})
