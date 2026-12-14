import "@fontsource/pixelify-sans/latin-700.css"
import "@fontsource/space-grotesk/latin-600.css"
import "@fontsource/space-grotesk/latin-700.css"
import "./style.css"
import {
  ArrowLeft,
  createIcons,
  Download,
  Flag,
  Flame,
  Hand,
  Keyboard,
  LayoutGrid,
  Lock,
  Medal,
  Play,
  RotateCcw,
  Settings,
  Square,
  Star,
  Trophy,
  Upload,
  X,
} from "lucide"
import {
  accuracy,
  attempt,
  badges,
  chapters,
  empty,
  finish,
  glyph,
  layouts,
  parseProgress,
  readLayout,
  unlocked,
} from "./game.ts"
import { guide, keyboard, showKey } from "./keyboard.ts"
import { levels } from "./levels/index.ts"

const layoutName = {
  US: "US · QWERTY",
  UK: "UK · QWERTY",
  DE: "DE · German QWERTZ",
  "DE-CH": "DE-CH · Swiss German QWERTZ",
  "FR-CH": "FR-CH · Swiss French QWERTZ",
  FR: "FR · French AZERTY",
} as const

function $<T extends Element = HTMLElement>(selector: string) {
  const el = document.querySelector<T>(selector)
  if (!el) throw new Error(`Missing ${selector}`)
  return el
}
const dialog = $<HTMLDialogElement>("dialog")
const ctx = $<HTMLCanvasElement>("canvas").getContext("2d")
const icons = () =>
  createIcons({
    icons: {
      LayoutGrid,
      Medal,
      Trophy,
      Star,
      Settings,
      RotateCcw,
      Hand,
      X,
      Play,
      Square,
      Keyboard,
      ArrowLeft,
      Flame,
      Lock,
      Flag,
      Download,
      Upload,
    },
  })
const slot = "keyquest-v1"
let progress = empty()
let canSave = true
try {
  const saved = localStorage.getItem(slot)
  if (saved !== null) progress = parseProgress(saved)
} catch {
  canSave = false
  $("#warning").textContent =
    "Couldn’t read your save. Export your new stars in Settings before you leave."
}

function save() {
  $("#stars span").textContent = String(progress.stars.length)
  if (!canSave) return
  try {
    localStorage.setItem(slot, JSON.stringify(progress))
    $("#warning").textContent = ""
  } catch {
    $("#warning").textContent =
      "Can’t save in this browser. Export your stars in Settings before you leave."
  }
}

let level = levels[0]
let mode: "Warm-up" | "Run" | "Free practice" = "Warm-up"
let hits = 0,
  misses = 0,
  start = 0,
  lastHit = -Infinity
let typed = ""
let demo = -1
let demoTimer: number
const sequence = () => (mode === "Warm-up" ? level.warmup : level.prompt)

function reset(next: typeof mode) {
  clearInterval(demoTimer)
  dialog.close()
  demo = -1
  mode = next
  hits = misses = start = 0
  typed = ""
  lastHit = -Infinity
  document.body.style.setProperty("--accent", level.color)
  $("#number").textContent = `${Math.ceil(level.id / 4)}-${((level.id - 1) % 4) + 1}`
  $("#title").textContent = level.title
  $("#practice").innerHTML =
    mode === "Free practice"
      ? '<i data-lucide="arrow-left"></i>Back to level'
      : '<i data-lucide="keyboard"></i>Free practice'
  render()
}

function render(missed = false) {
  const keys = $("#keys")
  if (keys.dataset.layout !== progress.layout) {
    keys.innerHTML = keyboard[progress.layout].html
    keys.dataset.layout = progress.layout
    if (progress.layout === "US") delete keys.dataset.iso
    else keys.dataset.iso = ""
  }
  const free = mode === "Free practice"
  const watching = demo >= 0
  const index = watching ? demo : hits
  const text = free ? typed : sequence()
  const prompt = $("#prompt")
  prompt.replaceChildren()
  const offset = free ? 0 : Math.max(0, Math.min(index - 2, text.length - 10))
  for (const [i, c] of [...text.slice(offset, offset + 10)].entries()) {
    const tile = document.createElement("span")
    tile.className = free || i + offset < index ? "done" : i + offset === index ? "current" : ""
    tile.textContent = glyph(c)
    prompt.append(tile)
  }
  if (free && !typed) prompt.textContent = "Try any key!"
  const info = showKey(free ? typed.slice(-1) : text[index] || "", $("#hands"), progress.layout)
  const hint = $("#hint")
  hint.classList.toggle("miss", missed)
  const shift =
    info?.shift === "RightShift" ? "Hold right Shift + " : info?.shift ? "Hold left Shift + " : ""
  hint.textContent = info
    ? `${missed ? "Try again!  " : ""}${shift}${info.finger} · ${free ? "Pressed" : "Tap"} ${info.label}`
    : free
      ? "Type anything you like"
      : "Great job!"
  $("#count").textContent = free ? "∞" : `${index} / ${text.length}`
  $("#mode").innerHTML =
    `<i data-lucide="${mode === "Warm-up" ? "flame" : free ? "keyboard" : "flag"}"></i>${watching ? "Watch" : mode}`
  $("#demo").hidden = free
  $("#demo").innerHTML = watching
    ? '<i data-lucide="square"></i>Stop'
    : '<i data-lucide="play"></i>Show me'
  icons()
}

$("#demo").onclick = () => {
  if (demo >= 0) {
    clearInterval(demoTimer)
    demo = -1
  } else {
    demo = hits
    demoTimer = window.setInterval(() => {
      if (++demo > sequence().length) {
        clearInterval(demoTimer)
        demo = -1
      }
      lastHit = performance.now()
      render()
    }, 800)
  }
  render()
}

function openPanel(title: string, html: string, required = false) {
  $("h2").textContent = title
  $("#close").hidden = required
  dialog.oncancel = (event) => {
    if (required) event.preventDefault()
  }
  $("#content").innerHTML = html
  icons()
  dialog.showModal()
}

function completed() {
  if (mode === "Warm-up") {
    openPanel(
      "Warm-up complete!",
      `<p>Type all ${level.prompt.length} keys to earn a star. If you miss a key, just try again.</p><button id="go" class="primary">Play ${level.title}</button>`,
      true,
    )
    $("#go").onclick = () => reset("Run")
    return
  }
  const before = badges(progress)
  const ms = Math.round(performance.now() - start)
  progress = finish(progress, level, misses, ms)
  save()
  const earned = badges(progress).filter((b, i) => b[2] && !before[i][2])
  openPanel(
    "Level complete!",
    `<p>★ ${progress.stars.length} of 24 stars · ${accuracy(hits, misses)}% accuracy · ${(ms / 1000).toFixed(1)}s</p>
  ${earned.map((b) => `<p class="reward">New badge · ${b[0]}</p>`).join("")}
  <button id="again" class="primary">Play again</button><button id="map">Levels</button>`,
    true,
  )
  $("#again").onclick = () => reset("Run")
  $("#map").onclick = () => {
    reset("Warm-up")
    showLevels()
  }
}

window.addEventListener("keydown", (event) => {
  if (
    dialog.open ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.isComposing ||
    demo >= 0
  )
    return
  const key = event.key
  if (
    key === " " &&
    event.target instanceof HTMLButtonElement &&
    event.target.matches(":focus-visible")
  )
    return
  if (!guide(key, progress.layout)) return
  event.preventDefault()
  if (event.repeat) return
  if (event.target instanceof HTMLButtonElement) event.target.blur()
  if (mode === "Free practice") {
    typed = (typed + key).slice(-10)
    render()
    return
  }
  if (event.getModifierState("CapsLock") && /[a-z]/i.test(key)) {
    $("#hint").textContent = "Turn off Caps Lock to keep playing"
    return
  }
  const correct = attempt(sequence(), hits, key)
  if (correct === null) return
  if (!start) start = performance.now()
  if (correct) {
    lastHit = performance.now()
    hits++
  } else misses++
  render(!correct)
  if (hits === sequence().length) completed()
})

function showLevels() {
  openPanel(
    "Collect all 24 stars",
    chapters
      .map((chapter, i) => {
        const locked = !unlocked(chapter[0], progress.stars)
        return `<h3>Chapter ${i + 1}${locked ? ` · Finish Chapter ${i} first` : ""}</h3><div class="chapter">${chapter
          .map((id) => {
            const game = levels.find((l) => l.id === id)
            const done = progress.stars.includes(id)
            return `<button data-id="${id}" ${locked || !game ? "disabled" : ""}>${done ? '<i data-lucide="star"></i>' : locked ? '<i data-lucide="lock"></i>' : ""}${game?.title || (locked ? id : "Soon")}</button>`
          })
          .join("")}</div>`
      })
      .join(""),
  )
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-id]:enabled")) {
    button.onclick = () => {
      const selected = levels.find((l) => l.id === Number(button.dataset.id))
      if (!selected) return
      level = selected
      reset("Warm-up")
    }
  }
}

$("#levels").onclick = $("#stars").onclick = showLevels
$("#badges").onclick = () =>
  openPanel(
    "Badges",
    badges(progress)
      .map(
        ([name, goal, earned]) =>
          `<p class="row ${earned ? "reward" : ""}"><i data-lucide="${earned ? "medal" : "lock"}"></i>${name}<span>${goal}</span></p>`,
      )
      .join(""),
  )
$("#scores").onclick = () =>
  openPanel(
    "Leaderboard",
    `<p>Top runs in this browser · Accuracy first, then speed</p>` +
      (progress.scores
        .map(
          (s, i) =>
            `<p class="row">#${i + 1}  ${levels.find((l) => l.id === s.level)?.title || `Level ${s.level}`}<span>${s.accuracy}% · ${(s.ms / 1000).toFixed(1)}s</span></p>`,
        )
        .join("") || "Finish a level to see your score!"),
  )
$("#settings").onclick = () => {
  openPanel(
    "Settings",
    `<label>Keyboard <select id="layout">
      ${layouts.map((id) => `<option value="${id}">${layoutName[id]}</option>`).join("")}
    </select></label>
    <p>Stars, badges and scores stay in this browser. Export a copy before switching devices.</p>
    <button id="export"><i data-lucide="download"></i>Export progress</button>
    <button id="import"><i data-lucide="upload"></i>Import progress</button>
    <input type="file" hidden accept=".json" /><p role="alert" id="error"></p>`,
  )
  const layout = $<HTMLSelectElement>("#layout")
  layout.value = progress.layout
  layout.onchange = () => {
    progress.layout = readLayout(layout.value)
    save()
    render()
  }
  const file = $<HTMLInputElement>('[type="file"]')
  $("#export").onclick = () => {
    const link = document.createElement("a")
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(progress)], { type: "application/json" }),
    )
    link.download = "keyquest.json"
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  $("#import").onclick = () => file.click()
  file.onchange = async () => {
    const selected = file.files?.[0]
    if (!selected) return
    file.value = ""
    try {
      if (selected.size > 10000) throw new Error()
      const next = parseProgress(await selected.text())
      if (!dialog.open || !file.isConnected) return
      openPanel(
        "Replace progress?",
        `<p>This file has ${next.stars.length} stars. Importing replaces your current stars, badges, scores and keyboard setting.</p><button id="replace" class="primary">Replace progress</button>`,
      )
      $("#replace").onclick = () => {
        progress = next
        canSave = true
        save()
        level = levels[0]
        reset("Warm-up")
      }
    } catch {
      if (file.isConnected) $("#error").textContent = "That file didn’t work. Try a KeyQuest save."
    }
  }
}
$("#close").onclick = () => dialog.close()
$("#restart").onclick = () => reset("Warm-up")
$("#practice").onclick = () => reset(mode === "Free practice" ? "Warm-up" : "Free practice")
const opacity = $<HTMLInputElement>("#opacity")
opacity.oninput = () => {
  $("#hands").style.opacity = String(Number(opacity.value) / 100)
}
$("#stars span").textContent = String(progress.stars.length)
reset("Warm-up")

function animate(time: number) {
  if (!dialog.open || hits === sequence().length) {
    if (ctx)
      level.draw(ctx, {
        hits: Math.max(hits, demo),
        total: sequence().length,
        time,
        sinceHit: Math.max(0, time - lastHit),
        demo: demo >= 0,
      })
  }
  requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
