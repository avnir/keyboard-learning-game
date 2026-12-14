import type { Level } from "./game.ts"

const fox = [
  "         ##    ##  ",
  "         #o#  #o#  ",
  "        #ooy##yo#  ",
  " ##     #ooooooo#  ",
  "#ww#   #oooyooooo# ",
  "#www#  #oooyoyo#o# ",
  " #wyo###ooooooooow#",
  " #ooooo#oowwwwww## ",
  "  #orroo#oowwwww#  ",
  "   ##rorro#####    ",
  "    #ooooooow#     ",
  "    #roorroo#      ",
  "    #r# ##r#       ",
  "    ##   ##        ",
]
const colors: Record<string, string> = {
  "#": "#402337",
  o: "#ff7623",
  w: "#fff5d8",
  y: "#ffb735",
  r: "#be3921",
}

function landscape(ctx: CanvasRenderingContext2D) {
  function box(x: number, y: number, w: number, h: number, color: string) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  let seed = 42
  const rand = (n: number) => {
    seed = (seed * 16807) % 2147483647
    return seed % n
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 62)
  sky.addColorStop(0, "#388ded")
  sky.addColorStop(0.7, "#83e6ff")
  sky.addColorStop(1, "#ffface")
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 400, 88)
  for (const [x, y] of [
    [-3, 28],
    [68, 19],
    [131, 32],
    [206, 14],
    [275, 25],
    [349, 17],
  ]) {
    for (const [dx, w, h] of [
      [0, 42, 3],
      [6, 29, 6],
      [12, 12, 9],
      [15, 6, 11],
      [27, 6, 8],
    ]) {
      box(x + dx, y - h, w, h, "#fffdf0")
    }
    box(x + 3, y - 2, 35, 2, "#cdfafa")
    box(x - 8, y + 2, 8, 1, "#e3ffff")
  }
  for (const [x, y] of [
    [25, 22],
    [103, 28],
    [242, 23],
    [330, 33],
    [168, 16],
    [397, 18],
  ]) {
    for (let i = 0; i < 55; i++) {
      const w = Math.floor(i * 0.93) + 1
      const snow = i < 12
      const split = Math.floor(i * 0.25) + rand(3)
      box(x - w, y + i, w + split, 1, snow ? "#e5fdff" : "#60c6e0")
      box(x + split, y + i, w - split + 2, 1, snow ? "#b5ecff" : "#419cca")
      if (i >= 9 && i < 17) box(x - w + 4, y + i, 17 - i, 1, "#e5fdff")
    }
  }
  for (let x = 0; x < 400; x++) {
    const y = Math.floor(48 + 5 * Math.sin(x / 18) + 4 * Math.sin(x / 8))
    box(x, y, 1, 30, "#358cbc")
  }
  function pine(x: number, y: number, h: number, light: string, dark: string) {
    box(x - 1, y, 3, 72 - y, "#255977")
    for (let i = 0; i < h; i++) {
      const w = Math.floor(i / 5 + (i % Math.ceil(h / 3)) / 3)
      box(x - w, y + i, w + 1, 1, light)
      box(x + 1, y + i, w, 1, dark)
    }
  }
  for (let x = 0; x < 410; x += 3 + rand(5)) pine(x, 40 + rand(15), 23, "#238aa2", "#197a93")
  for (const [x, h] of [
    [6, 48],
    [23, 30],
    [76, 22],
    [115, 26],
    [202, 25],
    [291, 30],
    [311, 20],
    [376, 37],
    [393, 54],
  ])
    pine(x, 70 - h, h, "#106873", "#12506b")
  for (let x = 0; x < 410; x += 3) {
    const y = 60 + rand(7)
    box(x, y, 6, 10, "#1d9370")
    box(x, y + 2, 6, 9, "#167756")
  }
  box(0, 72, 400, 16, "#81434a")
  for (let i = 0; i < 370; i++)
    box(
      rand(400),
      74 + rand(14),
      2 + rand(5),
      2 + rand(3),
      ["#ad5450", "#693952", "#b86b47"][rand(3)],
    )
  box(0, 69, 400, 6, "#523750")
  box(0, 68, 400, 5, "#228443")
  box(0, 68, 400, 3, "#6ccf2f")
  box(0, 68, 400, 1, "#d2ff56")
  for (let x = 0; x < 400; x += 2) {
    box(x, 71, 2, rand(4), "#399c39")
    box(x, 68, 1, -rand(3), "#9aeb3b")
    if (rand(8) === 0) {
      box(x, 64, 1, 4, "#9add41")
      box(x - 1, 63, 3, 2, rand(2) ? "#fff1a1" : "#ff7d94")
      box(x, 64, 1, 1, "#ffbb22")
    }
  }
  box(375, 32, 2, 36, "#382744")
  box(375, 33, 1, 34, "#fff7ce")
  box(374, 30, 4, 3, "#ffda42")
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++)
      box(377 + i * 3, 34 + j * 3, 3, 3, (i + j) % 2 ? "#242340" : "white")
}

let background: ImageData
export const foxRun: Level = {
  id: 1,
  title: "Fox Run",
  color: "#59f1c4",
  warmup: "fjfjjfjf",
  prompt: "ffjjfjffjj",
  draw(ctx, { hits, total, time, sinceHit }) {
    if (!background) {
      landscape(ctx)
      background = ctx.getImageData(0, 0, 400, 88)
    }
    ctx.putImageData(background, 0, 0)
    const step = 333 / total
    for (let i = hits + 1; i <= total; i++) {
      const x = Math.round(25 + step * i)
      const y = Math.round(51 + 1.6 * Math.sin(time / 290 + i))
      ctx.fillStyle = "#b35b1a"
      ctx.fillRect(x - 4, y - 3, 9, 8)
      ctx.fillRect(x - 3, y - 5, 7, 12)
      ctx.fillStyle = "#ffcc1d"
      ctx.fillRect(x - 3, y - 3, 7, 7)
      ctx.fillRect(x - 2, y - 4, 5, 9)
      ctx.fillStyle = "#fff594"
      ctx.fillRect(x - 2, y - 3, 4, 1)
      ctx.fillRect(x - 3, y - 2, 1, 3)
      ctx.fillRect(x, y - 2, 1, 5)
      if ((Math.floor(time / 410) + i) % 4 === 0) {
        ctx.fillRect(x + 5, y - 7, 1, 5)
        ctx.fillRect(x + 3, y - 5, 5, 1)
      }
    }
    const jump = hits ? Math.min(sinceHit / 220, 1) : 1
    const x = Math.round(5 + step * (hits - 1 + jump))
    const y = Math.round(40 - 12 * Math.sin(Math.PI * jump))
    ctx.fillStyle = "#163d5a70"
    ctx.fillRect(x + 4, 67, 24, 2)
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(2, 2)
    fox.forEach((row, j) => {
      ;[...row].forEach((c, i) => {
        if (c === " ") return
        ctx.fillStyle = colors[c]
        ctx.fillRect(i, j, 1, 1)
      })
    })
    ctx.restore()
  },
}
