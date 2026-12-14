import type { Layout } from "./game.ts"

const names = ["pinky", "ring", "middle", "index"]
const home = [225, 325, 425, 525]

function deck(iso: boolean, rows: string[][]) {
  // Each two-character legend gives the plain and Shift characters in order.
  // ISO adds the key beside left Shift and the tall Enter (Return over Enter).
  const board = [
    ...rows,
    ["Ctrl", "Meta", "Alt", "Space", iso ? "AltGr" : "Alt", "Meta", "Menu", "Ctrl"],
  ]
  const widths: Record<string, number> = {
    Backspace: 2,
    Tab: 1.5,
    Return: 1.5,
    "\\": iso ? 1 : 1.5,
    Caps: 1.75,
    Enter: iso ? 1.25 : 2.25,
    Shift: iso ? 1.25 : 2.25,
    RightShift: 2.75,
    Space: 6.25,
  }
  const fingers = [
    "00123344567777",
    "00123344567777",
    "00123344567777",
    iso ? "0001233445677" : "001233445677",
    "00087777",
  ]
  const keys = new Map<string, { finger: number; x: number; y: number; label: string }>()
  const shifted = new Map<string, string>()
  const html = board
    .map((row, r) => {
      let x = 0
      return row
        .map((legend, i) => {
          const pair = legend.length === 2
          const key = pair ? legend[0] : legend
          const width = widths[key] ?? (r === 4 ? 1.25 : 1)
          const finger = Number(fingers[r][i])
          const id = key === "Space" ? " " : key
          const label = pair || key === "Space" ? key : key.toUpperCase()
          const face = key === "Return" ? "" : key === "RightShift" ? "SHIFT" : label
          if (pair) shifted.set(legend[1], key)
          else if (key.length === 1) shifted.set(label, key)
          keys.set(id, { finger, x: x + width * 50, y: r * 100 + 50, label })
          x += width * 100
          const top = iso && pair ? `<small>${legend[1]}</small>` : ""
          return `<div class="key finger${finger} ${width > 1 ? "wide" : ""}" style="grid-column: span ${width * 4}" data-key="${id}">${top}${face}</div>`
        })
        .join("")
    })
    .join("")
  return { html, keys, shifted }
}

export const keyboard = {
  US: deck(false, [
    ["`~", "1!", "2@", "3#", "4$", "5%", "6^", "7&", "8*", "9(", "0)", "-_", "=+", "Backspace"],
    ["Tab", ..."qwertyuiop", "[{", "]}", "\\|"],
    ["Caps", ..."asdfghjkl", ";:", "'\"", "Enter"],
    ["Shift", ..."zxcvbnm", ",<", ".>", "/?", "RightShift"],
  ]),
  UK: deck(true, [
    ["`¬", "1!", '2"', "3£", "4$", "5%", "6^", "7&", "8*", "9(", "0)", "-_", "=+", "Backspace"],
    ["Tab", ..."qwertyuiop", "[{", "]}", "Return"],
    ["Caps", ..."asdfghjkl", ";:", "'@", "#~", "Enter"],
    ["Shift", "\\|", ..."zxcvbnm", ",<", ".>", "/?", "RightShift"],
  ]),
  DE: deck(true, [
    ["^°", "1!", '2"', "3§", "4$", "5%", "6&", "7/", "8(", "9)", "0=", "ß?", "´`", "Backspace"],
    ["Tab", ..."qwertzuiop", "ü", "+*", "Return"],
    ["Caps", ..."asdfghjkl", "ö", "ä", "#'", "Enter"],
    ["Shift", "<>", ..."yxcvbnm", ",;", ".:", "-_", "RightShift"],
  ]),
  "DE-CH": deck(true, [
    ["§°", "1+", '2"', "3*", "4ç", "5%", "6&", "7/", "8(", "9)", "0=", "'?", "^`", "Backspace"],
    ["Tab", ..."qwertzuiop", "üè", "¨!", "Return"],
    ["Caps", ..."asdfghjkl", "öé", "äà", "$£", "Enter"],
    ["Shift", "<>", ..."yxcvbnm", ",;", ".:", "-_", "RightShift"],
  ]),
  "FR-CH": deck(true, [
    ["§°", "1+", '2"', "3*", "4ç", "5%", "6&", "7/", "8(", "9)", "0=", "'?", "^`", "Backspace"],
    ["Tab", ..."qwertzuiop", "èü", "¨!", "Return"],
    ["Caps", ..."asdfghjkl", "éö", "àä", "$£", "Enter"],
    ["Shift", "<>", ..."yxcvbnm", ",;", ".:", "-_", "RightShift"],
  ]),
  FR: deck(true, [
    ["²", "&1", "é2", '"3', "'4", "(5", "-6", "è7", "_8", "ç9", "à0", ")°", "=+", "Backspace"],
    ["Tab", ..."azertyuiop", "^¨", "$£", "Return"],
    ["Caps", ..."qsdfghjklm", "ù%", "*µ", "Enter"],
    ["Shift", "<>", ..."wxcvbn", ",?", ";.", ":/", "!§", "RightShift"],
  ]),
}

export function guide(char: string, layout: Layout = "US") {
  if (char.length !== 1) return null
  const { keys, shifted } = keyboard[layout]
  const key = shifted.get(char) ?? char
  const target = keys.get(key)
  if (!target) return null
  const f = target.finger
  const finger = f === 8 ? "Right thumb" : f < 4 ? `Left ${names[f]}` : `Right ${names[7 - f]}`
  const shift = key === char ? "" : f < 4 ? "RightShift" : "Shift"
  return {
    key,
    finger,
    shift,
    shiftTarget: keys.get(shift),
    label: target.label,
    target,
  }
}

function glove(right: boolean, info: ReturnType<typeof guide>) {
  const x0 = right ? 1350 : 0
  let outline = "M 183 550 L 182 487 Q 154 426 184 360"
  let active = ""
  for (let i = 0; i < 4; i++) {
    const f = right ? 7 - i : i
    const shift = info?.shiftTarget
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

export function showKey(char: string, hands: Element, layout: Layout) {
  const info = guide(char, layout)
  for (const el of document.querySelectorAll<HTMLElement>(".key")) {
    el.classList.toggle(
      "active",
      !!info && (el.dataset.key === info.key || el.dataset.key === info.shift),
    )
  }
  hands.innerHTML = glove(false, info) + glove(true, info)
  return info
}
