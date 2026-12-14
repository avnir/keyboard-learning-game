import type { Level } from "../game.ts"

function pixels(ctx: CanvasRenderingContext2D) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
}

export const ch5: Level[] = [
  {
    id: 13,
    title: "Reef Claw",
    color: "#47e4ff",
    warmup: "ccmm,,cmcm,,",
    prompt: "cm,mc,cam,mac,mice,comic,",
    draw(ctx, { hits, total, time, sinceHit }) {
      const box = pixels(ctx)
      for (let i = 0; i < 11; i++) box(0, i * 8, 400, 8, `hsl(${180 + i * 3} 76% ${58 - i * 4}%)`)
      for (let i = 0; i < 24; i++) {
        const x = (i * 97) % 400
        const y = 80 - ((time / 60 + i * 37) % 88)
        box(x, y, 4, 4, "#afffff66")
        box(x + 1, y + 1, 2, 2, "#12709c")
        box(x, 78, 16, 10, "#e3ad79")
        for (let j = 0; j < 5; j++)
          box(x + j * 3, 77 - ((i + j) % 4), 3, 12, j % 2 ? "#ffd693" : "#ffedac")
      }
      for (const x of [5, 377]) {
        for (let i = 0; i < 3; i++) {
          const y = 40 + i * 10
          box(x + i * 6, y, 5, 40, "#d94a78")
          box(x + i * 6, y, 3, 21, "#ff8879")
          box(x + i * 6 - 3, y, 10, 4, "#ffb09a")
        }
      }
      function pearl(x: number, y: number) {
        box(x - 5, y - 3, 10, 6, "#bc9fff")
        box(x - 3, y - 5, 6, 10, "#bc9fff")
        box(x - 4, y - 3, 8, 5, "#cffaff")
        box(x - 2, y - 4, 4, 3, "white")
      }
      const step = 350 / total
      const t = hits ? Math.min(1, sinceHit / 380) : 1
      const x = 25 + step * (Math.min(hits, total - 1) - (hits < total ? 1 - t : 0) + 0.5)
      const y = 36 + Math.max(0, 1 - t * 1.5) * 23
      for (let i = hits; i < total; i++) pearl(25 + step * (i + 0.5), 67)
      box(0, 1, 400, 4, "#183556")
      box(x - 2, 2, 4, Math.round(y), "#203955")
      box(x - 9, y - 6, 18, 10, "#ff5939")
      box(x - 6, y - 8, 12, 4, "#ff9160")
      for (const side of [-1, 1]) {
        box(x + side * 4 - 2, y - 4, 4, 4, "white")
        box(x + side * 4 - 1, y - 3, 2, 3, "#183556")
        box(x + side * 10 - 2, y, 4, 10, "#ff815c")
        box(x + side * 8 - 3, y + 9, 6, 4, "#ff4531")
      }
      if (t < 1) pearl(x, y + 8)
    },
  },
  {
    id: 14,
    title: "Volt Bounce",
    color: "#cd9bff",
    warmup: "vvnnvnvnnv",
    prompt: "vn,nv,van,vine,neon,seven,",
    draw(ctx, { hits, total, time, sinceHit }) {
      const box = pixels(ctx)
      box(0, 0, 400, 88, "#130e31")
      for (let i = 0; i < 400; i += 16) box(i, 0, 1, 88, "#271950")
      for (let i = 0; i < 88; i += 8) box(0, i, 400, 1, "#271950")
      const cols = Math.ceil(total / 2)
      const step = Math.floor(380 / cols)
      const center = (i: number) => 200 + ((i % cols) - (cols - 1) / 2) * step
      const t = hits ? Math.min(1, sinceHit / 320) : 1
      const left = hits < cols ? hits : total - 1 - hits
      const x = center(Math.max(0, left))
      for (let i = hits; i < total; i++) {
        const bx = center(i < cols ? i : total - 1 - i)
        const by = i < cols ? 50 : 34
        box(bx - step / 2 + 1, by - 7, step - 2, 14, i < cols ? "#ff3689" : "#10caff")
        box(bx - step / 2 + 2, by - 6, step - 4, 2, "#ffffff99")
        box(bx, by - 4, 3, 3, "white")
        box(bx - 2, by - 1, 5, 2, "white")
        box(bx - 2, by + 1, 2, 3, "white")
      }
      const prev = center(hits <= cols ? Math.max(0, hits - 1) : total - hits)
      const ball = prev + (x - prev) * Math.max(0, 2 * t - 1)
      const height = hits <= cols ? 61 : 45
      box(ball - 16, 78, 32, 5, "#9654ff")
      box(ball - 14, 77, 28, 2, "#e9caff")
      const y = t < 1 ? 73 - (73 - height) * Math.sin(t * Math.PI) : 68 + 5 * Math.cos(time / 130)
      box(ball - 5, y - 5, 10, 10, "#4dffcd44")
      box(ball - 3, y - 3, 6, 6, "#81ffea")
      box(ball - 2, y - 2, 3, 3, "white")
      if (t > 0.4 && t < 1)
        for (const dx of [-1, 1]) box(prev + dx * t * 18, height - 12 + t * 10, 3, 3, "#ffe343")
    },
  },
  {
    id: 15,
    title: "Flapjack Stack",
    color: "#ffb07d",
    warmup: "xx..x.x..x",
    prompt: "x.x.mix.six.fox.wax.exit.",
    draw(ctx, { hits, total, time, sinceHit }) {
      const box = pixels(ctx)
      for (let i = 0; i < 25; i++)
        for (let j = 0; j < 6; j++)
          box(i * 16, j * 16, 16, 16, ["#fff3d9", "#ffdacc", "#ffbcb6"][(i % 2) + (j % 2)])
      box(0, 73, 400, 15, "#ad5c51")
      box(0, 75, 400, 3, "#e89569")
      for (const x of [48, 316]) {
        box(x, 39, 36, 34, "#fffde6")
        box(x + 4, 45, 28, 24, "#c23656")
        box(x + 10, 48, 12, 5, "#fc8180")
        box(x - 2, 33, 40, 7, "#378e90")
        box(x, 34, 36, 2, "#7fc9b9")
        box(x + 12, 53, 12, 10, "#fff2d8")
      }
      box(139, 72, 122, 5, "#fffefa")
      box(148, 77, 104, 4, "#73afbc")
      const t = hits ? Math.min(1, sinceHit / 240) : 1
      for (let i = 0; i <= hits && i < total; i++) {
        const next = i === hits
        const drop = next ? 0 : i === hits - 1 ? t : 1
        const x = 200 + 55 * Math.sin(time / 440) * (1 - drop) + 3 * Math.sin(i * 4) * drop
        const y = 10 + drop * (59 - 2 * i)
        box(x - 40, y, 80, 3, "#a64b27")
        box(x - 38, y - 1, 76, 2, "#ffb44c")
        box(x - 34, y - 2, 68, 1, "#fff398")
        if (next) {
          box(x - 5, y - 8, 10, 5, "#c23656")
          box(x - 3, y - 5, 6, 4, "#ec4254")
          box(x - 3, y - 10, 6, 3, "#43854b")
          box(x - 3, y - 6, 2, 2, "#ffe197")
        }
      }
      if (hits === total && t === 1) {
        const y = 69 - 2 * hits
        box(171, y, 58, 4, "#c74c17")
        box(178, y, 6, 16, "#c74c17")
        box(185, y, 4, 9, "#c74c17")
        box(191, y - 5, 18, 6, "#ffe34b")
        box(192, y - 6, 16, 2, "#fffab0")
      }
    },
  },
  {
    id: 16,
    title: "Buzz Trail",
    color: "#d1f66a",
    warmup: "zzbbzbzbbz",
    prompt: "zb,bz,buzz.zig,zag.zebra.buzz.",
    draw(ctx, { hits, total, time, sinceHit }) {
      const box = pixels(ctx)
      box(0, 0, 400, 88, "#174731")
      for (let i = 0; i < 100; i++) {
        const x = (i * 71) % 400
        const y = (i * 43) % 88
        box(x, y, 9, 4, "#226143")
        box(x + 3, y - 3, 3, 10, "#226143")
      }
      const step = 366 / total
      const row = (i: number) => (i % 2 ? 74 : 50)
      for (let i = 1; i <= total; i++) {
        const x = 11 + i * step
        const y = row(i)
        const petal = i <= hits ? "#ff88bd" : "#fff8cf"
        box(x - 9, y - 4, 18, 8, petal)
        box(x - 4, y - 9, 8, 18, petal)
        box(x - 4, y - 4, 8, 8, "#da436e")
        if (i > hits) {
          box(x - 4, y - 4, 8, 8, "#f89921")
          box(x - 3, y - 3, 3, 3, "#ffef61")
          box(x + 1, y, 2, 3, "#ffef61")
        }
      }
      const t = hits ? Math.min(1, sinceHit / 250) : 1
      const x = 11 + (hits - 1 + t) * step
      const y = row(hits) + (row(hits - 1) - row(hits)) * (1 - t) - 10 + 2 * Math.sin(time / 120)
      box(x - 9, y - 5, 18, 10, "#221a32")
      box(x - 6, y - 4, 14, 8, "#ffce28")
      box(x - 3, y - 4, 3, 8, "#221a32")
      box(x + 4, y - 3, 2, 3, "#221a32")
      box(x - 8, y - 9, 8, 5, "#b5eeff")
      box(x - 5, y - (Math.sin(time / 40) > 0 ? 13 : 9), 6, 6, "white")
    },
  },
]
