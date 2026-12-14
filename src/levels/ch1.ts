import type { Level } from "../game.ts"

function pixels(ctx: CanvasRenderingContext2D) {
  function box(x: number, y: number, w: number, h: number, color: string) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
  return box
}

const dash: Level = {
  id: 2,
  title: "Neon Dash",
  color: "#ff91dd",
  warmup: "dkdkddkk",
  prompt: "ddkkdkdkdfjkkjfd",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    const pad = (x: number, y: number) => {
      box(x - 7, y - 3, 16, 10, "#2a1f6e")
      for (const dx of [-4, 1])
        for (const [ox, oy] of [
          [0, -1],
          [2, 1],
          [4, 3],
          [2, 5],
          [0, 7],
        ])
          box(x + dx + ox, y + oy - 1, 2, 2, "#52edff")
    }
    box(0, 0, 400, 88, "#28124a")
    for (let i = 0; i < 16; i++) {
      const w = Math.round(Math.sqrt(256 - (i - 8) ** 2))
      box(310 - w, 4 + i * 2, w * 2, 2, i < 6 ? "#ffcd71" : "#ff5179")
    }
    for (let i = 0; i < 40; i++) {
      const y = 8 + ((i * 17) % 23)
      box(i * 10, y, 10, 36 - y, "#110f2e")
      box(i * 10, y, 9, 1, "#ab52ea")
      for (let j = y + 3; j < 33; j += 5) box(i * 10 + 2, j, 4, 2, "#5e44ae")
    }
    box(0, 35, 400, 2, "#ff49c1")
    box(0, 85, 400, 2, "#40edff")
    for (let x = 0; x < 400; x += 20) box(x, 60, 12, 2, "#754487")
    for (let i = 0; i < 12; i++) box(379 + (i % 2) * 4, 37 + i * 4, 4, 4, "#ffedff")

    const keys = total === dash.warmup.length ? dash.warmup : dash.prompt
    const lane = (i: number) => ("df".includes(keys[Math.max(0, i)]) ? 49 : 73)
    const step = 354 / total
    for (let i = hits; i < total; i++) pad(26 + step * (i + 1), lane(i))
    const boost = hits ? Math.max(0, 1 - sinceHit / 180) : 0
    const x = 26 + step * (hits - boost)
    const y = lane(hits - 1) + boost * (lane(hits - 2) - lane(hits - 1))
    const trail = Math.round(8 + 15 * boost + 3 * Math.sin(time / 60))
    box(x - 11 - trail, y, trail, 3, "#52edff")
    box(x - 12, y - 3, 26, 8, "#ff398c")
    box(x - 8, y - 8, 12, 6, "#ff9bea")
    box(x - 4, y - 7, 7, 4, "#432479")
    box(x + 10, y - 2, 5, 3, "#ffffbc")
    for (const dx of [-10, 5]) {
      box(x + dx, y + 1, 7, 7, "#110f2e")
      box(x + dx + 2, y + 3, 3, 3, "#baffff")
    }
  },
}

const dive: Level = {
  id: 3,
  title: "Reef Salvage",
  color: "#70dfff",
  warmup: "slslslls",
  prompt: "ssllslslsddslkklsdfj",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    const fish = (x: number, y: number) => {
      box(x - 6, y - 3, 10, 7, "#ff7a2e")
      box(x - 4, y - 4, 6, 1, "#ffb35c")
      box(x + 4, y - 4, 3, 9, "#ffb35c")
      box(x - 1, y - 3, 2, 7, "white")
      box(x - 5, y - 2, 2, 2, "#144074")
    }
    box(0, 0, 400, 88, "#25d4cd")
    for (let i = 0; i < 4; i++)
      box(0, 10 + i * 22, 400, 22, ["#13baba", "#0a96aa", "#096a93", "#144074"][i])
    for (let i = 0; i < 32; i++) {
      const x = i * 13
      box(x, 78 + (i % 4), 13, 10, "#efad70")
      box(x, 78 + (i % 4), 13, 3, "#ffe59d")
      box(x, 70 - ((time / 35 + i * 31) % 70), 2, 2, "#a2ffff")
      if (i % 5 === 0) {
        box(x, 50, 4, 30, "#ff7065")
        box(x - 6, 60, 15, 4, "#ff7065")
        box(x + 6, 54, 4, 8, "#ffb294")
      }
    }
    for (let i = 0; i < 5; i++) {
      const x = ((time / 55 + i * 89) % 430) - 15
      const y = 15 + ((i * 19) % 40)
      box(x, y, 12, 6, "#85ffcd")
      box(x - 4, y - 1, 4, 8, "#37dbab")
      box(x + 9, y + 1, 2, 2, "#144074")
    }
    const step = 358 / total
    const lift = hits ? Math.min(1, sinceHit / 320) : 1
    const x =
      21 + step * (Math.min(hits, total - 1) - (hits < total ? Math.min(1, 2 - 2 * lift) : 0))
    const y = 38 + 2 * Math.sin(time / 400)
    for (let i = hits; i < total; i++) fish(21 + step * i, 70 + Math.sin(time / 200 + i))
    const hook = y + 10 + (60 - y) * Math.abs(2 * lift - 1)
    box(x, y, 1, Math.round(hook - y), "#fffadb")
    box(x - 5, hook - 4, 11, 4, "#d8e8fa")
    if (lift < 0.5) fish(x, hook + 3)
    box(x - 18, y - 6, 36, 13, "#ff982e")
    box(x - 13, y - 10, 26, 20, "#ffd642")
    box(x - 22, y - 5, 4, 11, "#ff6651")
    for (const dx of [-9, 2]) {
      box(x + dx, y - 5, 9, 10, "#174568")
      box(x + dx + 1, y - 4, 7, 7, "#3adce2")
      box(x + dx + 2, y - 3, 3, 2, "white")
    }
  },
}

const puzzle: Level = {
  id: 4,
  title: "Sunny Puzzle",
  color: "#ffda70",
  warmup: "aalasada",
  prompt: "asdfjklajakaslalaska",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#ffc3ad")
    for (let x = 0; x < 400; x += 20) {
      const y = 56 + 10 * Math.cos(x / 32)
      box(x, y, 20, 50, "#cb85b5")
      box(x, y + 14, 20, 40, "#925b9c")
      box(x, 18 + 6 * Math.sin(x), 14, 4, "#fff2db")
    }
    for (let i = -8; i <= 8; i++) {
      const w = Math.round(Math.sqrt(72 - i * i)) * 4
      box(200 - w, 42 + i * 4, 2 * w, 4, "#fff183")
    }
    for (const x of [184, 210]) {
      box(x, 34, 6, 9, "#77304e")
      box(x - 3, 45, 12, 5, "#ff9978")
    }
    box(194, 49, 12, 6, "#77304e")
    box(197, 52, 6, 3, "#ff7378")

    const width = 800 / total
    const cols = total / 4
    const piece = (i: number, lift: number) => {
      const x = 100 + (i % cols) * width
      const y = Math.floor(i / cols) * 22 - lift
      const fill = i === hits ? "#ef6496" : i % 2 ? "#7958b9" : "#9463ce"
      box(x, y, width, 22, "#492866")
      box(x + 1, y + 1, width - 2, 20, fill)
      box(x + 2, y + 2, width - 4, 2, "#ffb8e3")
      if (i % cols < cols - 1) box(x + width - 1, y + 8, 5, 6, fill)
      if (i < total - cols) box(x + width / 2 - 3, y + 21, 6, 4, fill)
    }
    for (let i = total - 1; i >= hits; i--) piece(i, i === hits ? 1 + Math.sin(time / 150) : 0)
    if (hits && sinceHit < 300) {
      ctx.globalAlpha = 1 - sinceHit / 300
      piece(hits - 1, sinceHit / 8)
      ctx.globalAlpha = 1
    }
  },
}

export const ch1 = [dash, dive, puzzle]
