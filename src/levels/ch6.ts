import type { Level } from "../game.ts"

function pixels(ctx: CanvasRenderingContext2D) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
}

const pond: Level = {
  id: 17,
  title: "Pad Parade",
  color: "#aff567",
  warmup: "hop on",
  prompt: "hop on a pad in the sun",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#137c86")
    for (let i = 0; i < 64; i++)
      box(((i * 59) % 400) + 4 * Math.sin(time / 600 + i), (i * 31) % 88, 12, 2, "#46c4bb")
    const text = total === pond.warmup.length ? pond.warmup : pond.prompt
    const pads = text.split(" ")
    const step = 348 / (pads.length - 1)
    let letter = 0
    pads.forEach((word, i) => {
      const x = 26 + step * i
      const y = 62 + (i % 2) * 10
      box(x - 20, y, 40, 10, "#064c58")
      box(x - 23, y, 46, 6, "#58b53b")
      box(x - 18, y - 3, 36, 7, "#a2db45")
      for (let j = 0; j < word.length; j++)
        box(x - 4 * word.length + j * 8, y + 1, 5, 3, letter++ < hits ? "#fff498" : "#488f38")
      letter++
    })
    const pad = text.slice(0, hits).split(" ").length - 1
    const leap = text[hits - 1] === " " ? 1 - Math.min(1, sinceHit / 300) : 0
    const x = 26 + step * (pad - leap)
    const y =
      59 +
      (pad % 2) * 10 -
      28 * Math.sin(leap * Math.PI) -
      3 * Math.sin(Math.min(1, sinceHit / 160) * Math.PI)
    box(x - 14, y - 14, 28, 14, "#22582d")
    box(x - 12, y - 16, 24, 14, "#89ed45")
    box(x - 7, y - 6, 14, 5, "#fff8b5")
    for (const side of [-1, 1]) {
      box(x + side * 8 - 5, y - 23, 10, 10, "#89ed45")
      box(x + side * 8 - 3, y - 21, 6, 7, "white")
      box(x + side * 8, y - 20, 3, 5, "#132b35")
      box(x + side * 13 - 4, y - 4, 8, 4, "#89ed45")
    }
    box(x - 4, y - 10, 8, 2, "#22582d")
  },
}

const bakery: Level = {
  id: 18,
  title: "Cherry Tower",
  color: "#ffabd2",
  warmup: "cherry cake",
  prompt: "vanilla chocolate blueberry raspberry sprinkles",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#ffecd6")
    for (let x = 0; x < 400; x += 32) {
      box(x, 0, 16, 76, "#ffdbce")
      box(x, 0, 32, 7, "#d85375")
      box(x + 2, 0, 28, 11, "#f17c88")
    }
    box(0, 76, 400, 12, "#54b6c6")
    const words = (total === bakery.warmup.length ? bakery.warmup : bakery.prompt).split(" ")
    let left = hits
    words.forEach((word, i) => {
      const x = ((i + 0.5) * 400) / words.length
      const layers = Math.max(0, Math.min(left, word.length))
      const icing = ["#ffc954", "#945349", "#8581e4", "#f25183", "#52d7b6"][i]
      box(x - 33, 73, 66, 4, "#fffaff")
      box(x - 27, 77, 54, 3, "#267497")
      for (let j = 0; j < layers; j++) {
        const y = 68 - j * 5 - (left === j + 1 ? 12 * Math.max(0, 1 - sinceHit / 150) : 0)
        box(x - 25, y, 50, 5, icing)
        box(x - 25, y, 50, 2, "#fff8df")
      }
      if (layers === word.length) {
        const y = 73 - layers * 5
        box(x, y - 11, 3, 6, "#418454")
        box(x - 4, y - 7, 9, 7, "#ec2853")
        box(x - 2, y - 6, 2, 2, "white")
      } else if (left >= 0) {
        box(x - 12 + 12 * Math.sin(time / 300), 14, 24, 4, icing)
      }
      left -= word.length + 1
    })
  },
}

const marquee: Level = {
  id: 19,
  title: "Marquee Glow",
  color: "#66ebff",
  warmup: "red, blue.",
  prompt: "red, blue, green. bounce the ball, then go again.",
  draw(ctx, { hits, total, sinceHit, time }) {
    const box = pixels(ctx)
    const text = total === marquee.warmup.length ? marquee.warmup : marquee.prompt
    box(0, 0, 400, 88, "#120934")
    for (let i = 0; i < 28; i++) box((i * 67) % 400, (i * 19) % 36, 2, 2, "#c9b6ff")
    box(18, 36, 364, 52, "#24124a")
    box(28, 44, 344, 36, "#3a1860")
    box(36, 8, 328, 30, "#4a1878")
    box(44, 14, 312, 18, "#1a0c38")
    const letters = [...text]
    const slot = 300 / letters.length
    letters.forEach((letter, i) => {
      const lit = i < hits
      const flash = i === hits - 1 && sinceHit < 180
      const x = 50 + slot * i
      box(x, 18, Math.max(2, slot - 1), 10, lit ? (flash ? "#fff6b0" : "#7af4ff") : "#2a1450")
      if (letter !== " ") box(x, 20, Math.max(2, slot - 2), 6, lit ? "#120934" : "#6a4a88")
    })
    const bulbs = 42
    for (let i = 0; i < bulbs; i++) {
      const along = i / bulbs
      const edge = along < 0.5 ? along * 2 : (along - 0.5) * 2
      const x = along < 0.5 ? 40 + edge * 320 : 360 - edge * 320
      const y = along < 0.5 ? 10 : 34
      const on = i < Math.round((hits / total) * bulbs) || Math.sin(time / 140 + i) > 0.65
      box(x, y, 5, 5, on ? ["#ff4d9a", "#ffe56a", "#5dfff2"][i % 3] : "#3a2060")
    }
    const open = (hits / total) * 150
    box(28, 44, 172 - open, 36, "#8d2d62")
    box(200 + open, 44, 172 - open, 36, "#8d2d62")
    box(28, 44, 344, 4, "#ffd36a")
    const x = 48 + (hits / Math.max(1, total)) * 300
    box(x - 8, 62, 16, 12, "#ffd36a")
    box(x - 4, 58, 8, 6, "#fff6c8")
    box(x - 10, 74, 20, 4, "#5dfff2")
  },
}

const train: Level = {
  id: 20,
  title: "Moon Rail",
  color: "#ffd18c",
  warmup: "all aboard.",
  prompt:
    "at dusk, a train rolled out of town. it crossed a tall bridge. on the other side, the moon was waiting.",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#272252")
    for (let i = 0; i < 50; i++)
      box((i * 73) % 400, (i * 17) % 47, 2, 2, Math.sin(time / 500 + i) > 0 ? "#ffecbe" : "#937ea9")
    for (let y = -15; y <= 15; y++) {
      const r = Math.round(Math.sqrt(240 - y * y))
      box(363 - r, 22 + y, r * 2, 1, "#ffe7a7")
    }
    for (let x = 0; x < 400; x += 3) {
      box(x, 50 + 9 * Math.sin(x / 24) + 4 * Math.cos(x / 7), 3, 48, "#72527f")
      box(x, 62 + 7 * Math.cos(x / 19), 3, 40, "#413458")
    }
    const progress = hits - Math.max(0, 1 - sinceHit / 160)
    const x = 47 + (progress * 344) / total
    for (let i = 0; i < x; i += 24) {
      box(i, 65, 5, 23, "#180f2d")
      box(i - 5, 65, 15, 6, "#180f2d")
    }
    box(0, 62, Math.round(x + 6), 4, "#160f28")
    box(0, 62, Math.round(x + 6), 1, "#ffbf74")
    for (let i = 0; i < 6; i++) {
      const age = (time / 60 + i * 7) % 42
      box(x - 11 - age, 31 - age * 0.7, 5 + i, 5, "#e4bcce88")
    }
    box(x - 45, 36, 21, 20, "#bf462f")
    box(x - 47, 33, 25, 4, "#211834")
    box(x - 40, 39, 11, 10, "#ffe696")
    box(x - 24, 43, 23, 13, "#e56238")
    box(x - 13, 34, 7, 10, "#241634")
    box(x - 15, 33, 11, 3, "#ffba5e")
    box(x - 2, 45, 4, 5, "#ffefab")
    for (let i = 0; i < 3; i++) {
      box(x - 44 + 15 * i, 52, 10, 10, "#191431")
      box(x - 41 + 15 * i, 55, 4, 4, "#ffa65a")
    }
  },
}

export const ch6 = [pond, bakery, marquee, train]
