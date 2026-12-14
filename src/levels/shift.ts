import type { Level } from "../game.ts"

function brush(ctx: CanvasRenderingContext2D) {
  function box(x: number, y: number, w: number, h: number, color: string) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
  function coin(x: number, y: number) {
    box(x - 4, y - 3, 9, 7, "#ad501e")
    box(x - 3, y - 5, 7, 10, "#ad501e")
    box(x - 3, y - 3, 7, 6, "#ffb512")
    box(x - 2, y - 4, 5, 8, "#ffdb35")
    box(x - 1, y - 3, 2, 5, "#fffbd0")
  }
  return { box, coin }
}

const bounce: Level = {
  id: 21,
  title: "Neon Bounce",
  color: "#e5a1ff",
  warmup: "Jj Kk Ll Hh",
  prompt: "Jam Hop Kip Lou Moon",
  draw(ctx, { hits, total, time, sinceHit }) {
    const { box, coin } = brush(ctx)
    box(0, 0, 400, 88, "#160e39")
    for (let x = 0; x < 400; x += 16) box(x, 0, 1, 88, "#34205a")
    for (let y = 0; y < 88; y += 16) box(0, y, 400, 1, "#34205a")
    const step = Math.floor(392 / total)
    const center = (i: number) => 200 + (i + 0.5 - total / 2) * step
    const t = hits ? Math.min(1, sinceHit / 320) : 1
    const broken = hits - (t < 0.45 ? 1 : 0)
    for (let i = broken; i < total; i++) {
      const x = center(i)
      const pink = i % 2 === 0
      box(x - step / 2, 28, step - 3, 18, pink ? "#a42187" : "#216ace")
      box(x - step / 2, 28, step - 3, 14, pink ? "#ff52bf" : "#37dafa")
      box(x - step / 2, 28, step - 3, 2, "#ffffffbb")
      coin(x - 1, 36)
    }
    const x = center(Math.min(total - 1, hits - 1 + Math.max(0, 2 * t - 1)))
    const y = 71 - 33 * (1 - Math.abs(2 * t - 1)) - 2 * Math.sin(time / 180)
    box(x - 16, 78, 32, 7, "#7341fd")
    box(x - 14, 77, 28, 4, "#74ffff")
    box(x - 4, y - 3, 9, 7, "#fff")
    box(x - 3, y - 4, 7, 9, "#fff")
    if (t >= 0.45 && t < 1) {
      for (const side of [-1, 1])
        box(center(hits - 1) + side * 12 * t, 36 + t * 22, 4, 4, "#fff579")
    }
  },
}

const dive: Level = {
  id: 22,
  title: "Reef Dive",
  color: "#74dfff",
  warmup: "Ff Dd Ss Aa",
  prompt: "Ava Ben Sam Tess Red Fox Cat",
  draw(ctx, { hits, total, time, sinceHit }) {
    const { box, coin } = brush(ctx)
    const sea = ctx.createLinearGradient(0, 0, 0, 88)
    sea.addColorStop(0, "#54ebdc")
    sea.addColorStop(1, "#143076")
    ctx.fillStyle = sea
    ctx.fillRect(0, 0, 400, 88)
    for (let i = 0; i < 40; i++) {
      const x = i * 10
      box(x, 0, 10, 3 + (i % 3), "#aeffef")
      box(x, 78 + (i % 5), 10, 12, "#142053")
      if (i % 3 === 0) {
        const c = i % 2 ? "#fe788c" : "#18cda4"
        box(x, 63 + (i % 7), 4, 19, c)
        box(x - 5, 72, 13, 4, c)
        box(x - 5, 68, 3, 6, c)
      }
      const y = 85 - ((time / 45 + i * 29) % 85)
      box(x, y, 2, 2, "#bcfffaaa")
    }
    const depth = (i: number) => 44 + 12 * Math.sin((i * Math.PI) / 2)
    const t = hits ? Math.min(1, sinceHit / 270) : 1
    const pos = hits - 1 + t
    for (let i = hits + 1; i <= total; i++) coin(40 + (i - pos) * 42, depth(i))
    const y = depth(pos) + 2 * Math.sin(time / 320)
    box(19, y - 14, 4, 9, "#ffbb26")
    box(19, y - 15, 9, 4, "#ff7136")
    box(5, y - 5, 7, 11, "#fd6738")
    box(10, y - 8, 26, 18, "#e76327")
    box(8, y - 6, 31, 12, "#ffac13")
    box(12, y - 9, 22, 10, "#ffe654")
    box(23, y - 6, 12, 12, "#123762")
    box(25, y - 4, 8, 8, "#62edff")
    box(26, y - 3, 3, 3, "#fff")
    if (t < 1) coin(39, y - 17 * t)
  },
}

const cakes: Level = {
  id: 23,
  title: "Cake Stack",
  color: "#ffadbc",
  warmup: "Mix, Mia. Bake, Ben.",
  prompt: "Mia, mix it. Ben, bake it. We made cake.",
  draw(ctx, { hits, total, time, sinceHit }) {
    const { box, coin } = brush(ctx)
    box(0, 0, 400, 88, "#fff1cf")
    for (let x = 0; x < 400; x += 20) {
      box(x, 0, 10, 76, "#ffe1bd")
      box(x, 76, 20, 12, "#f98792")
      box(x, 76, 10, 6, "#ffc0b7")
      box(x + 10, 82, 10, 6, "#ffc0b7")
    }
    const t = hits ? Math.min(1, sinceHit / 240) : 1
    const frosting = ["#ff7398", "#6adbbf", "#be91f4", "#ffae42"]
    for (let i = 0; i < 8; i++) {
      box(4 + 50 * i, 72, 42, 6, "#7793aa")
      box(2 + 50 * i, 71, 46, 4, "white")
    }
    for (let i = 0; i < Math.min(total, hits + 1); i++) {
      const col = i % 8
      const next = i === hits
      const target = 25 + 50 * col
      const drop = next ? 0 : i === hits - 1 ? t : 1
      const x = target + (200 + 40 * Math.sin(time / 320) - target) * (1 - drop)
      const landing = 66 - 9 * Math.floor(i / 8)
      const y = 8 + (landing - 8) * drop * drop
      box(x - 18, y - 5, 36, 10, "#984650")
      box(x - 16, y - 2, 32, 6, "#ffc879")
      box(x - 18, y - 6, 36, 5, frosting[col % 4])
      for (let j = -15; j <= 15; j += 10) {
        box(x + j, y - 4, 5, 6, frosting[col % 4])
        box(x + j, y - 5, 3, 2, "#fff")
      }
      coin(x, y)
    }
  },
}

const launch: Level = {
  id: 24,
  title: "Moon Launch",
  color: "#ffcc58",
  warmup: "Max, get ready. Lift off.",
  prompt: "Quick, jump aboard. Max and Zoe fly over the bright stars. We land on the moon.",
  draw(ctx, { hits, total, time, sinceHit }) {
    const { box, coin } = brush(ctx)
    const t = hits ? Math.min(1, sinceHit / 250) : 1
    const progress = (hits - 1 + t) / total
    box(0, 0, 400, 88, "#100e29")
    for (let i = 0; i < 80; i++) {
      const x = (i * 113) % 400
      const y = (i * 41 + progress * 420) % 88
      box(x, y, 1, t < 1 ? 4 : 1, i % 3 ? "#b1baff" : "#fff")
    }
    for (let i = -24; i <= 24; i++) {
      const w = Math.round(Math.sqrt(576 - i * i))
      box(342 - w, 51 + i, 2 * w, 1, "#918bc9")
      box(342 - w, 51 + i, Math.round(w * 1.6), 1, "#fff3cb")
    }
    box(326, 43, 9, 7, "#d1bdd0")
    box(341, 57, 12, 9, "#d1bdd0")
    box(340, 37, 5, 5, "#d1bdd0")
    for (let i = 0; i < total; i++) box(5 + i * 5, 80, 4, 5, i < hits ? "#ffcd39" : "#514780")
    const x = 38 + progress * 265
    const y = 54 - 23 * Math.sin(Math.PI * progress) + 2 * Math.sin(time / 200)
    const flame = Math.round(8 + 17 * (1 - t) + 3 * Math.sin(time / 45))
    box(x - flame, y - 4, flame, 8, "#ff6325")
    box(x - flame + 4, y - 2, flame, 4, "#ffe458")
    box(x, y - 14, 7, 28, "#ec385e")
    box(x, y - 8, 24, 16, "#ada9dd")
    box(x, y - 8, 24, 11, "#fffefa")
    box(x + 24, y - 6, 5, 12, "#ff4954")
    box(x + 29, y - 3, 4, 6, "#ff4954")
    box(x + 11, y - 5, 9, 9, "#333567")
    box(x + 13, y - 4, 6, 6, "#5deaff")
    if (hits < total) coin(x + 41 - t * 5, y)
  },
}

export const shift = [bounce, dive, cakes, launch]
