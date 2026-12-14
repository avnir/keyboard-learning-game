export interface Level {
  id: number
  title: string
  color: string
  warmup: string
  prompt: string
  draw(
    ctx: CanvasRenderingContext2D,
    frame: {
      hits: number
      total: number
      time: number
      sinceHit: number
      demo: boolean
    },
  ): void
}

export const chapters = Array.from({ length: 6 }, (_, i) =>
  Array.from({ length: 4 }, (_, j) => i * 4 + j + 1),
)
const ids = chapters.flat()

export const unlocked = (id: number, stars: number[]) =>
  ids.includes(id) && ids.slice(0, Math.floor((id - 1) / 4) * 4).every((n) => stars.includes(n))

export type Run = { level: number; accuracy: number; ms: number }
export const layouts = ["US", "UK", "DE", "DE-CH", "FR-CH", "FR"] as const
export type Layout = (typeof layouts)[number]

export function readLayout(value: unknown): Layout {
  return typeof value === "string" && (layouts as readonly string[]).includes(value)
    ? (value as Layout)
    : "US"
}
export type Progress = { version: 1; layout: Layout; stars: number[]; scores: Run[] }
export const empty = (): Progress => ({ version: 1, layout: "US", stars: [], scores: [] })

function rank(a: Run, b: Run) {
  return b.accuracy - a.accuracy || a.ms - b.ms
}

export const accuracy = (hits: number, misses: number) => Math.floor((100 * hits) / (hits + misses))

export const glyph = (c: string) => (c === " " ? "␣" : c)

export function finish(progress: Progress, level: Level, misses: number, ms: number): Progress {
  return {
    ...progress,
    stars: [...new Set([...progress.stars, level.id])],
    scores: [
      ...progress.scores,
      { level: level.id, accuracy: accuracy(level.prompt.length, misses), ms },
    ]
      .sort(rank)
      .slice(0, 10),
  }
}

export function parseProgress(text: string): Progress {
  const p = JSON.parse(text)
  if (
    p?.version !== 1 ||
    !Array.isArray(p.stars) ||
    p.stars.length > ids.length ||
    new Set(p.stars).size !== p.stars.length ||
    !p.stars.every((id: number) => unlocked(id, p.stars)) ||
    !Array.isArray(p.scores) ||
    p.scores.length > 10 ||
    !!p.stars.length !== !!p.scores.length ||
    !p.scores.every(
      (s: Run) =>
        p.stars.includes(s?.level) &&
        Number.isSafeInteger(s.ms) &&
        s.ms >= 0 &&
        Number.isInteger(s.accuracy) &&
        s.accuracy >= 0 &&
        s.accuracy <= 100,
    )
  )
    throw new Error("Invalid progress")
  return {
    version: 1,
    layout: readLayout(p.layout),
    stars: p.stars,
    scores: p.scores.map(({ level, accuracy, ms }: Run) => ({ level, accuracy, ms })).sort(rank),
  }
}

export function badges(p: Progress) {
  return [
    ["First steps", "Finish a level", p.stars.length > 0],
    ["Bullseye", "Finish with no slips", p.scores[0]?.accuracy === 100],
    ["Trailblazer", "Finish Chapter 1", unlocked(5, p.stars)],
    ["Key master", "Collect all 24 stars", p.stars.length === ids.length],
  ] as const
}

export function attempt(text: string, hits: number, key: string) {
  if (hits >= text.length || key.length !== 1) return null
  return text[hits] === key
}
