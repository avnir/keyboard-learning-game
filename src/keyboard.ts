const rows = [
  ["`", ..."1234567890-=", "Backspace"],
  ["Tab", ..."qwertyuiop[]\\"],
  ["Caps", ..."asdfghjkl;'", "Enter"],
  ["Shift", ..."zxcvbnm,./", "Shift"],
  ["Ctrl", "Meta", "Alt", "Space", "Alt", "Meta", "Menu", "Ctrl"],
]
const widths = [
  { 13: 2 },
  { 0: 1.5, 13: 1.5 },
  { 0: 1.75, 12: 2.25 },
  { 0: 2.25, 11: 2.75 },
  { 0: 1.25, 1: 1.25, 2: 1.25, 3: 6.25, 4: 1.25, 5: 1.25, 6: 1.25, 7: 1.25 },
] as Record<number, number>[]
const fingers = ["00123344567777", "00123344567777", "0012334456777", "001233445677", "00087777"]
const names = ["pinky", "ring", "middle", "index"]
const symbols = "`1234567890-=[]\\;',./"
const shifted = '~!@#$%^&*()_+{}|:"<>?'
const keys = new Map<string, { finger: number; x: number; y: number }>()
const home = [225, 325, 425, 525]

export const keyboard = rows
  .map((row, r) => {
    let x = 0
    return row
      .map((key, i) => {
        const width = widths[r][i] || 1
        const finger = Number(fingers[r][i])
        const label = key === "Space" ? " " : key
        const id = key === "Shift" && i ? "RightShift" : label
        keys.set(id, { finger, x: x + width * 50, y: r * 100 + 50 })
        const element = `<div class="key finger${finger} ${width > 1 ? "wide" : ""}" style="grid-column: span ${width * 4}" data-key="${id}">${key.toUpperCase()}</div>`
        x += width * 100
        return element
      })
      .join("")
  })
  .join("")

export function guide(char: string) {
  const symbol = shifted.indexOf(char)
  const key = symbol < 0 ? char.toLowerCase() : symbols[symbol]
  const target = keys.get(key)
  if (!target || char.length !== 1) return null
  const f = target.finger
  const finger = f === 8 ? "Right thumb" : f < 4 ? `Left ${names[f]}` : `Right ${names[7 - f]}`
  const shift = key === char ? "" : f < 4 ? "RightShift" : "Shift"
  return { key, finger, shift, label: key === " " ? "Space" : key.toUpperCase(), target }
}

function glove(right: boolean, info: ReturnType<typeof guide>) {
  const x0 = right ? 1350 : 0
  let outline = "M 183 550 L 182 487 Q 154 426 184 360"
  let active = ""
  for (let i = 0; i < 4; i++) {
    const f = right ? 7 - i : i
    const shift = info?.shift && keys.get(info.shift)
    const target =
      info?.target.finger === f ? info.target : shift && shift.finger === f ? shift : null
    const x = target ? (right ? x0 - target.x : target.x) : home[i]
    const y = target ? target.y : 250
    const base = home[i]
    const curve = `L ${x - 39} ${y} a 39 39 0 0 1 78 0 L ${base + 41} 380`
    outline += i ? ` Q ${base - 50} 399 ${base - 41} 380 ${curve}` : curve
    if (target) active = `M ${base - 41} 380 ${curve} q -40 32 -82 0`
  }
  const thumb = "556 404 Q 603 405 642 433 Q 680 493 603 491 L 515 489"
  outline += ` L ${thumb} Q 493 511 482 550 Z`
  if (right && info?.key === " ") active = `M ${thumb}`
  return `<g transform="translate(${x0},0) scale(${right ? -1 : 1},1)">
    <path d="${outline}"/>
    <path class="seam" d="M183 517 Q332 531 492 517 M210 413 Q301 449 405 431"/>
    <path class="lit" d="${active}"/>
  </g>`
}

export function showKey(char: string, hands: Element) {
  const info = guide(char)
  for (const el of document.querySelectorAll<HTMLElement>(".key")) {
    el.classList.toggle(
      "active",
      !!info && (el.dataset.key === info.key || el.dataset.key === info.shift),
    )
  }
  hands.innerHTML = glove(false, info) + glove(true, info)
  return info
}
