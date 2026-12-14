import assert from "node:assert/strict"
import test from "node:test"
import { foxRun } from "../src/fox.ts"
import { empty, finish, type Layout, layouts, parseProgress } from "../src/game.ts"
import { guide, keyboard } from "../src/keyboard.ts"
import { levels } from "../src/levels/index.ts"

function assertPairs(layout: Layout, pairs: string[]) {
  for (const pair of pairs) {
    const plain = guide(pair[0], layout)
    const shifted = guide(pair[1], layout)
    assert.ok(plain && shifted, layout + pair)
    assert.equal(plain.shift, "", layout + pair)
    assert.equal(shifted.key, pair[0])
    assert.equal(shifted.shift, plain.target.finger < 4 ? "RightShift" : "Shift")
  }
}

test("every layout can type every lesson, letter, comma and period", () => {
  assert.equal(new Set(levels.map((level) => level.id)).size, 24)
  assert.deepEqual(Object.keys(keyboard), [...layouts])
  const letters = "abcdefghijklmnopqrstuvwxyz"
  for (const layout of layouts) {
    for (const level of levels) {
      for (const text of [level.warmup, level.prompt]) {
        assert.match(text, /^[a-zA-Z ,.]+$/)
        for (const char of text) {
          const info = guide(char, layout)
          assert.ok(info && Number.isInteger(info.target.finger), `${layout} ${level.id} ${char}`)
          if (info.shift) assert.ok(info.shiftTarget)
        }
      }
    }
    for (const char of `${letters}${letters.toUpperCase()} ,.`) {
      const info = guide(char, layout)
      assert.ok(info && Number.isInteger(info.target.finger), layout + char)
      if (/[A-Z]/.test(char)) assert.ok(info.shift)
      else if (char === "." && layout === "FR") assert.equal(info.shift, "Shift")
      else assert.equal(info.shift, "")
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
  assertPairs("DE-CH", [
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
  ])
  assert.equal(guide("@", "DE-CH"), null)
})

test("UK keeps QWERTY letters and ISO symbol keys", () => {
  for (const letter of "abcdefghijklmnopqrstuvwxyz") {
    assert.equal(guide(letter, "UK")?.target.x, guide(letter)?.target.x)
    assert.equal(guide(letter, "UK")?.finger, guide(letter)?.finger)
  }
  assertPairs("UK", [
    "`¬",
    "1!",
    '2"',
    "3£",
    "4$",
    "5%",
    "6^",
    "7&",
    "8*",
    "9(",
    "0)",
    "-_",
    "=+",
    "[{",
    "]}",
    ";:",
    "'@",
    "#~",
    "\\|",
    ",<",
    ".>",
    "/?",
  ])
  assert.equal(guide("\\", "UK")?.target.x, 175)
  assert.equal(guide("@", "US")?.key, "2")
  assert.equal(guide("@", "UK")?.key, "'")
  assert.match(keyboard.UK.html, /data-key="Return"/)
  assert.doesNotMatch(keyboard.US.html, /data-key="Return"/)
})

test("German QWERTZ matches Swiss letter positions and its own symbols", () => {
  for (const letter of "abcdefghijklmnopqrstuvwxyz")
    assert.equal(guide(letter, "DE")?.target.x, guide(letter, "DE-CH")?.target.x)
  assertPairs("DE", [
    "^°",
    "1!",
    '2"',
    "3§",
    "4$",
    "5%",
    "6&",
    "7/",
    "8(",
    "9)",
    "0=",
    "ß?",
    "´`",
    "üÜ",
    "+*",
    "öÖ",
    "äÄ",
    "#'",
    "<>",
    ",;",
    ".:",
    "-_",
  ])
  assert.equal(guide("@", "DE"), null)
  assert.equal(guide("<", "DE")?.target.x, 175)
})

test("Swiss French swaps accent keys with Swiss German and keeps the rest", () => {
  for (const [fr, de] of [
    ["è", "ü"],
    ["ü", "è"],
    ["é", "ö"],
    ["ö", "é"],
    ["à", "ä"],
    ["ä", "à"],
  ] as const) {
    assert.equal(guide(fr, "FR-CH")?.target.x, guide(de, "DE-CH")?.target.x)
    assert.equal(!!guide(fr, "FR-CH")?.shift, !!guide(de, "DE-CH")?.shift)
  }
  for (const letter of "abcdefghijklmnopqrstuvwxyz")
    assert.equal(guide(letter, "FR-CH")?.target.x, guide(letter, "DE-CH")?.target.x)
  assertPairs("FR-CH", ["èü", "éö", "àä", "§°", "4ç", "'?", "¨!", "$£", "<>"])
})

test("French AZERTY moves A Q Z W and M and shifts digits and period", () => {
  for (const [fr, us] of [
    ["a", "q"],
    ["q", "a"],
    ["z", "w"],
    ["w", "z"],
    ["m", ";"],
    [",", "m"],
    [".", ","],
  ] as const)
    assert.equal(guide(fr, "FR")?.target.x, guide(us)?.target.x)
  assert.equal(guide(".", "FR")?.shift, "Shift")
  assert.equal(guide(",", "FR")?.shift, "")
  for (const digit of "1234567890") assert.ok(guide(digit, "FR")?.shift)
  for (const plain of "&é\"'(-è_çà)=") assert.equal(guide(plain, "FR")?.shift, "")
  assertPairs("FR", ["&1", "é2", '"3', "'4", "(5", "-6", "è7", "_8", "ç9", "à0", ")°", "=+"])
  assert.equal(guide("<", "FR")?.target.x, 175)
  assert.match(keyboard.FR.html, /data-key="Return"/)
})

test("layout survives scoring and save round trips, older saves use US", () => {
  for (const layout of layouts) {
    const p = finish({ ...empty(), layout }, foxRun, 0, 123)
    assert.equal(parseProgress(JSON.stringify(p)).layout, layout)
  }
  const p = finish({ ...empty(), layout: "DE-CH" }, foxRun, 0, 123)
  assert.deepEqual(parseProgress(JSON.stringify({ ...p, layout: undefined })), {
    ...p,
    layout: "US",
  })
  assert.equal(parseProgress(JSON.stringify({ ...p, layout: "NOPE" })).layout, "US")
})
