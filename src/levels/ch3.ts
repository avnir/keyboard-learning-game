import type { Level } from "../game.ts"

function pixels(ctx: CanvasRenderingContext2D) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
}

function coin(box: ReturnType<typeof pixels>, x: number, y: number) {
  box(x - 4, y - 4, 9, 9, "#a35321")
  box(x - 3, y - 5, 7, 9, "#ffac18")
  box(x - 2, y - 4, 5, 7, "#ffe054")
  box(x - 1, y - 3, 2, 5, "#fff9bb")
}

const pond: Level = {
  id: 5,
  title: "Lily Leap",
  color: "#b5ed64",
  warmup: "fgfjhjgh",
  prompt: "gghhghhgfgjhhjgfgh",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#208889")
    for (let i = 0; i < 80; i++)
      box(((i * 51 + time / 120) % 410) - 10, (i * 37) % 88, 11, 2, "#42aaa0")
    for (let x = 0; x < 400; x += 7) {
      const h = 5 + (x % 11)
      box(x, 0, 8, h, "#165746")
      box(x, 0, 5, h - 3, "#459946")
      box(x, 89 - h, 5, h, "#196347")
      box(x, 88 - h, 2, h, "#96cf42")
      if (x % 49 === 14) {
        box(x - 6, 6, 15, 5, "#fa87aa")
        box(x - 2, 3, 7, 8, "#ffe6ed")
        box(x, 8, 3, 3, "#ffb01d")
      }
    }
    const step = 364 / total
    const pad = (i: number) => 66 - (i % 2) * 13
    for (let i = 0; i <= total; i++) {
      const x = 18 + step * i
      const y = pad(i)
      box(x - 10, y, 21, 8, "#0b6054")
      box(x - 12, y, 25, 5, "#71c637")
      box(x - 8, y - 2, 17, 5, "#c4eb59")
      box(x + 4, y - 2, 4, 3, "#208889")
      if (i > hits) coin(box, x, y - 10 + Math.sin(time / 250 + i))
    }
    const t = hits ? Math.min(1, sinceHit / 250) : 1
    const x = 18 + step * (hits - 1 + t)
    const y = pad(hits) + (pad(hits - 1) - pad(hits)) * (1 - t) - 10 * Math.sin(Math.PI * t)
    box(x - 11, y - 5, 23, 6, "#263930")
    box(x - 10, y - 13, 21, 12, "#263930")
    box(x - 8, y - 12, 17, 10, "#8deb35")
    box(x - 5, y - 6, 11, 4, "#fffbc2")
    box(x - 3, y - 8, 7, 2, "#263930")
    for (const dx of [-6, 6]) {
      box(x + dx - 4, y - 18, 9, 9, "#263930")
      box(x + dx - 2, y - 16, 5, 6, "white")
      box(x + dx, y - 15, 3, 4, "#263930")
    }
  },
}

const bricks: Level = {
  id: 6,
  title: "Neon Bounce",
  color: "#7cdcff",
  warmup: "dedkikei",
  prompt: "eeiieieidekiefijhide",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#150d36")
    for (let i = 0; i < 400; i += 16) box(i, 0, 1, 88, "#32205c")
    for (let i = 0; i < 88; i += 12) box(0, i, 400, 1, "#32205c")
    const cols = total / 2
    const w = 368 / cols
    const x = (i: number) => 16 + (i < cols ? i + 0.5 : total - i - 0.5) * w
    const y = (i: number) => (i < cols ? 49 : 33)
    for (let i = hits; i < total; i++) {
      const left = x(i) - w / 2
      box(left, y(i) - 6, Math.floor(w) - 3, 13, ["#ff3b92", "#874eff", "#00c9da"][i % 3])
      box(left, y(i) - 6, Math.floor(w) - 3, 2, "#ffd9ff")
      coin(box, x(i), y(i))
    }
    const t = hits ? Math.min(1, sinceHit / 310) : 1
    const next = Math.min(hits, total - 1)
    const prev = Math.max(0, hits - 1)
    const px = x(prev) + (x(next) - x(prev)) * t
    const bottom = hits === total ? 72 : y(next) + 12 + 3 * Math.sin(time / 130)
    const py = t < 0.5 ? y(prev) + (72 - y(prev)) * 2 * t : 72 + (bottom - 72) * (2 * t - 1)
    box(px - 18, 77, 36, 6, "#ff38b3")
    box(px - 14, 77, 28, 3, "#ffefff")
    box(px - 5, py - 5, 10, 10, "#38fff963")
    box(px - 3, py - 3, 6, 6, "#a5ffff")
    box(px - 2, py - 2, 3, 3, "white")
  },
}

const reef: Level = {
  id: 7,
  title: "Reef Rescue",
  color: "#ffad71",
  warmup: "frfjujru",
  prompt: "rruuruurfrjuhererushrug",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    for (const [i, color] of ["#ffdfaf", "#48cedd", "#129dbd", "#086299", "#113c73"].entries())
      box(0, i * 18, 400, 18, color)
    for (let i = 0; i < 50; i++) {
      box(i * 8, 16 + 2 * Math.sin(time / 350 + i), 8, 3, "#fff7df")
      const h = 4 + ((i * 13) % 19)
      box(i * 8, 88 - h, 4, h, "#0c756f")
      box(i * 8 + 4, 93 - h, 3, h, "#29bca0")
      box((i * 73) % 400, 84 - ((time / 40 + i * 23) % 60), 2, 2, "#85e6f6")
    }
    box(304, 9, 39, 8, "#b84330")
    box(309, 16, 29, 4, "#753445")
    box(317, 2, 17, 7, "white")
    box(320, 4, 8, 5, "#214663")
    const text = total === reef.warmup.length ? reef.warmup : reef.prompt
    // Left-hand keys surface the fish, right-hand keys dive.
    const depth = (i: number) => ("asdfger".includes(text[i - 1]) ? 39 : 60)
    const step = 274 / total
    const left = Math.max(0, 1 - sinceHit / 260)
    const x = 30 + step * (hits - left)
    const y = depth(hits) + left * (depth(hits - 1) - depth(hits)) + 2 * Math.sin(time / 240)
    for (let i = hits + 1; i <= total; i++) coin(box, 30 + i * step, depth(i))
    box(305, 13, 1, 19, "#fffbd6")
    box(302, 28, 7, 5, "#ff5256")
    box(x - 23, y - 9 + 3 * Math.sin(time / 100), 9, 18, "#ff6742")
    box(x - 16, y - 6, 30, 13, "#982c55")
    box(x - 10, y - 10, 19, 20, "#ff7831")
    box(x - 14, y - 6, 28, 11, "#ffab36")
    box(x - 7, y - 9, 5, 18, "#fff5d7")
    box(x + 4, y - 6, 7, 7, "white")
    box(x + 7, y - 5, 4, 5, "#182553")
    box(x + 9, y + 3, 5, 2, "#982c55")
    for (let i = 0; i < 4; i++)
      box(x - 29 - i * 6, y + (i % 2) * 6, 2 + Math.round(4 * left), 2, "#aaffff")
  },
}

const cat = [
  " ##      ## ",
  " #p#    #p# ",
  " #pp####pp# ",
  " #ooowwooo# ",
  "#oooooooooo#",
  "#o##oooo##o#",
  "#oppwwwwppo#",
  "#owwwppwwwo#",
  " #ww#ww#ww# ",
  "  ########  ",
]
const fur: Record<string, string> = { "#": "#572934", o: "#ff9233", p: "#ff736d", w: "#fff1be" }

const puzzle: Level = {
  id: 8,
  title: "Mystery Tiles",
  color: "#ffa5d0",
  warmup: "hugslike",
  prompt: "fishjadesilkduskhairgear",
  draw(ctx, { hits, total, time, sinceHit }) {
    const box = pixels(ctx)
    box(0, 0, 400, 88, "#562859")
    for (let i = 0; i < 36; i++) {
      const x = (i * 71) % 400
      const y = (i * 31) % 88
      box(x - 3, y, 8, 2, "#974678")
      box(x, y - 3, 2, 8, "#974678")
    }
    box(112, 2, 104, 84, "#ffe4a0")
    box(116, 4, 96, 80, "#ffbfd7")
    cat.forEach((row, j) => {
      for (const [i, c] of [...row].entries())
        if (c !== " ") box(116 + i * 8, 4 + j * 8, 8, 8, fur[c])
    })
    const w = 96 / (total / 4)
    for (let i = Math.max(0, hits - 1); i < total; i++) {
      const x = 116 + Math.floor(i / 4) * w
      const y = 4 + (i % 4) * 20
      const h = i < hits ? Math.max(0, 20 - Math.floor(sinceHit / 10)) : 20
      if (!h) continue
      box(x, y, w, h, "#482e70")
      box(x + 1, y + 1, w - 2, Math.max(0, h - 2), i === hits ? "#ff5798" : "#9664ce")
      if (h === 20) coin(box, x + w / 2, y + 10)
    }
    const text = total === puzzle.warmup.length ? puzzle.warmup : puzzle.prompt
    const start = Math.floor(Math.min(hits, total - 1) / 4) * 4
    ctx.save()
    ctx.font = '700 30px "Pixelify Sans", monospace'
    ctx.textAlign = "center"
    for (let i = 0; i < 4; i++) {
      const x = 230 + i * 38
      const active = start + i === hits
      const y = active ? 30 + Math.round(2 * Math.sin(time / 200)) : 34
      box(x, y + 4, 34, 40, "#351c44")
      box(x, y, 34, 40, start + i < hits ? "#94f4c5" : active ? "#ffdb63" : "#fff0d8")
      ctx.fillStyle = "#572934"
      ctx.fillText(text[start + i], x + 17, y + 28)
    }
    ctx.restore()
  },
}

export const ch3 = [pond, bricks, reef, puzzle]
