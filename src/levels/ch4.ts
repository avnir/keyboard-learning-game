import type { Level } from "../game.ts"

function pixels(ctx: CanvasRenderingContext2D) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
}

const bricks: Level = {
  id: 9,
  title: "Neon Break",
  color: "#ef92ff",
  warmup: "ftfjyjtyty",
  prompt: "ttyyftjytrytyetiytyt",
  draw(ctx, { hits, total, sinceHit, time }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#170f38")
    for (let i = 0; i < 400; i += 16) box(i, 0, 1, 88, "#322054")
    for (let i = 0; i < 88; i += 8) box(0, i, 400, 1, "#322054")
    const width = 360 / (total / 2)
    const x = (i: number) => 20 + width * (i < total / 2 ? i + 0.5 : total - i - 0.5)
    const y = (i: number) => (i < total / 2 ? 23 : 8)
    for (let i = hits; i < total; i++) {
      const left = x(i) - width / 2
      box(left, y(i), width - 3, 12, "#6b378e")
      box(left, y(i), width - 3, 9, ["#fa569d", "#ffad36", "#25dbdf", "#a786ff"][i % 4])
      box(left + 2, y(i) + 1, width - 7, 2, "#ffffff99")
    }
    const bounce = hits ? Math.min(1, sinceHit / 300) : 1
    const target = Math.min(hits, total - 1)
    const paddle = x(target) + (x(Math.max(0, hits - 1)) - x(target)) * (1 - bounce)
    box(paddle - 18, 74, 36, 6, "#25dbdf")
    box(paddle - 15, 74, 30, 2, "white")
    const ball = hits ? y(hits - 1) + 5 : 68
    const height = ball + (68 - ball) * bounce ** 2 - 3 * Math.abs(Math.sin(time / 210))
    box(paddle - 5, height - 5, 10, 10, "#ff71f044")
    box(paddle - 3, height - 3, 6, 6, "white")
  },
}

const sail: Level = {
  id: 10,
  title: "Wave Rally",
  color: "#64dcff",
  warmup: "swslolwowo",
  prompt: "wowowlslowwoodwoolwayout",
  draw(ctx, { hits, total, sinceHit, time }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#ffdfa2")
    for (let i = -10; i <= 10; i++) {
      const r = Math.round(Math.sqrt(100 - i * i))
      box(304 - r, 13 + i, 2 * r, 1, "#fff9dc")
    }
    for (let x = 0; x < 400; x += 3) {
      const h = Math.round(7 + 4 * Math.sin(x / 20) + 3 * Math.cos(x / 8))
      box(x, 24 - h, 3, h, "#ea9475")
    }
    box(0, 24, 400, 64, "#26bcca")
    box(0, 54, 400, 34, "#1689b6")
    for (let i = 0; i < 76; i++)
      box((i * 79 + time / 80) % 400, 25 + ((i * 17) % 62), 8, 2, "#affffb88")
    const step = 340 / total
    const lane = (i: number) => 56 + 14 * Math.sin(i * 1.3)
    for (let i = hits + 1; i <= total; i++) {
      const x = 24 + step * i
      box(x - 4, lane(i), 9, 4, "#075e91")
      box(x - 3, lane(i) - 4, 7, 6, "#ff563b")
      box(x - 2, lane(i) - 3, 5, 2, "white")
    }
    const move = hits ? Math.min(1, sinceHit / 260) : 1
    const x = 24 + step * (hits - 1 + move)
    const y = lane(hits - 1) * (1 - move) + lane(hits) * move + Math.sin(time / 240)
    for (let i = 0; i < 3; i++) box(x - 24 - i * 4, y + i * 3, 18, 2, "#bcffff")
    box(x - 14, y - 3, 30, 5, "#542f56")
    box(x - 10, y + 2, 21, 3, "#542f56")
    box(x - 2, y - 29, 2, 26, "#542f56")
    for (let i = 1; i <= 10; i++) {
      box(x, y - 27 + 2 * i, i + 3, 2, i < 6 ? "#fff9dc" : "#ff663c")
      box(x - 2 - i, y - 27 + 2 * i, i, 2, "#fff9dc")
    }
  },
}

const cakes: Level = {
  id: 11,
  title: "Cake Stack",
  color: "#ffad93",
  warmup: "aqapqpqp",
  prompt: "qqppquipquiltpoppyquietpup",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#ffe2df")
    for (let x = 0; x < 400; x += 20) {
      box(x, 0, 10, 88, "#fff0d6")
      box(x, 0, 20, 7, x % 40 ? "#e76f87" : "#ff94ac")
    }
    box(0, 76, 400, 12, "#a36b69")
    const icing = ["#ff809a", "#7ee2c6", "#c29aff", "#ffbf52"]
    for (let i = 0; i < 4; i++) {
      box(28 + i * 92, 73, 68, 5, "#669bb7")
      box(24 + i * 92, 71, 76, 4, "white")
    }
    for (let i = 0; i <= Math.min(hits, total - 1); i++) {
      const next = i === hits
      const x = 34 + (i % 4) * 92 + (next ? 30 * Math.sin(time / 380) : 0)
      const base = 63 - 8 * Math.floor(i / 4)
      const y = next ? 10 : i === hits - 1 ? 10 + (base - 10) * Math.min(1, sinceHit / 200) : base
      box(x, y, 56, 8, "#994d45")
      box(x + 2, y, 52, 6, "#ffcf81")
      box(x, y, 56, 3, icing[i % 4])
      for (let j = 3; j < 56; j += 12) box(x + j, y + 1, 4, 3, "#fff6ee")
    }
  },
}

const reef: Level = {
  id: 12,
  title: "Bubble Haul",
  color: "#a6ef74",
  warmup: "quayfish",
  prompt: ["fish", "lake", "sway", "ship", "quay", "pool", "tide", "raft"].join(""),
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#083459")
    for (let i = 0; i < 6; i++) box(0, i * 10, 400, 10, `rgba(41,239,217,${0.32 - i * 0.05})`)
    for (let x = 0; x < 400; x += 6) {
      const height = Math.round(10 + 5 * Math.cos(x / 19))
      box(x, 88 - height, 6, height, "#266b74")
      if (x % 30 === 0)
        for (let i = 0; i < 10; i++)
          box(x + 3 * Math.sin(time / 490 + i / 3), 82 - i * 2, 4, 3, "#44c6a4")
    }
    // Each four-letter word pops one bubble.
    const count = total / 4
    for (let i = 0; i < count; i++) {
      const left = 4 * (i + 1) - hits
      const x = ((i + 0.5) * 400) / count
      const y = 38 + 7 * Math.sin(time / 470 + i * 2) - (left === 0 ? sinceHit / 8 : 0)
      if (left < 0 || y < -20) continue
      for (let j = 0; j < Math.min(4, left); j++) {
        for (let k = 0; k < 16; k++) {
          const angle = ((j + k / 16) * Math.PI) / 2
          box(x + 20 * Math.cos(angle), y + 20 * Math.sin(angle), 2, 2, "#a0efff")
        }
      }
      const color = ["#ffd249", "#ff827d", "#baacff"][i % 3]
      box(x - 13, y - 5, 5, 11, color)
      box(x - 8, y - 4, 18, 9, color)
      box(x - 5, y - 7, 11, 15, color)
      box(x - 3, y - 6, 3, 13, "#fff7d6")
      box(x + 4, y - 3, 3, 3, "#092046")
    }
  },
}

export const ch4 = [bricks, sail, cakes, reef]
