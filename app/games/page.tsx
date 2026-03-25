"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { logGame } from "@/lib/api"

// ── NAVBAR (matching hero.tsx style) ─────────────────────────
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-[#5B4B8A]/10">
      <Link href="/" className="font-bold text-xl tracking-tight text-[#1A1225]">
        Bloom<span className="text-[#5B4B8A]">Better</span>
      </Link>
      <ul className="flex items-center gap-6 list-none">
        <li><Link href="/" className="text-sm text-[#6B6B8A] hover:text-[#1A1225] transition-colors">Home</Link></li>
        <li><Link href="/about" className="text-sm text-[#6B6B8A] hover:text-[#1A1225] transition-colors">About</Link></li>
        <li><Link href="/games" className="text-sm text-[#6B6B8A] hover:text-[#1A1225] transition-colors">Games</Link></li>
        <li>
          <Link href="/resources" className="text-sm font-semibold text-white bg-[#5B4B8A] px-4 py-2 rounded-full hover:bg-[#4A3568] transition-colors">
            Help & Resources
          </Link>
        </li>
      </ul>
    </nav>
  )
}

// ── MOOD OVERLAY ──────────────────────────────────────────────
function MoodOverlay({ show, title, onSubmit }: {
  show: boolean
  title: string
  onSubmit: (score: number) => void
}) {
  const [selected, setSelected] = useState(0)
  const emojis = ["😢", "😔", "😐", "🙂", "😊"]

  const handleSubmit = () => {
    if (!selected) return
    onSubmit(selected)
    setSelected(0)
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#352F3E]/50 backdrop-blur-md">
      <div className="bg-[#FDFBFF] rounded-3xl p-9 text-center max-w-sm w-[90%] shadow-2xl">
        <h3 className="font-serif text-xl text-[#352F3E] mb-2">{title}</h3>
        <p className="text-sm text-[#7A7186] mb-5">No right answer. Just check in with yourself.</p>
        <div className="flex justify-center gap-3 mb-6">
          {emojis.map((emoji, i) => (
            <button
              key={i}
              onClick={() => setSelected(i + 1)}
              className={`text-3xl w-12 h-12 rounded-full flex items-center justify-center border-3 transition-all ${
                selected === i + 1
                  ? "border-[#5B4B8A] bg-[#EDE8F5] scale-110"
                  : "border-transparent hover:border-[#C9BDE0]"
              }`}
              style={{ borderWidth: "3px" }}
            >
              {emoji}
            </button>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className="bg-[#5B4B8A] text-white px-6 py-3 rounded-full font-medium text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#4A3568] transition-colors"
        >
          Save & Continue
        </button>
      </div>
    </div>
  )
}

// ── BREATHING BUBBLE GAME ─────────────────────────────────────
function BreathingGame({ onComplete }: { onComplete: () => void }) {
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState("Press Start")
  const [scale, setScale] = useState("scale-100")
  const [cycles, setCycles] = useState(0)
  const [pattern, setPattern] = useState("relaxing")
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const runningRef = useRef(false)
  const cyclesRef = useRef(0)

  const patterns: Record<string, { label: string; duration: number; scale: string }[]> = {
    relaxing: [
      { label: "Breathe in…", duration: 4000, scale: "scale-[1.35]" },
      { label: "Hold gently…", duration: 7000, scale: "scale-[1.35]" },
      { label: "Breathe out…", duration: 8000, scale: "scale-[0.8]" },
    ],
    box: [
      { label: "Breathe in…", duration: 4000, scale: "scale-[1.35]" },
      { label: "Hold…", duration: 4000, scale: "scale-[1.35]" },
      { label: "Breathe out…", duration: 4000, scale: "scale-[0.8]" },
      { label: "Hold…", duration: 4000, scale: "scale-[0.8]" },
    ],
    calm: [
      { label: "Breathe in…", duration: 5000, scale: "scale-[1.35]" },
      { label: "Breathe out…", duration: 5000, scale: "scale-[0.8]" },
    ],
  }

  const stop = useCallback(() => {
    runningRef.current = false
    if (timerRef.current) clearTimeout(timerRef.current)
    setRunning(false)
    setPhase("Press Start")
    setScale("scale-100")
  }, [])

  const runCycle = useCallback((phases: typeof patterns.relaxing, idx: number) => {
    if (!runningRef.current) return
    if (idx >= phases.length) {
      cyclesRef.current += 1
      setCycles(cyclesRef.current)
      runCycle(phases, 0)
      return
    }
    const p = phases[idx]
    setPhase(p.label)
    setScale(p.scale)
    timerRef.current = setTimeout(() => runCycle(phases, idx + 1), p.duration)
  }, [])

  const toggle = () => {
    if (running) {
      stop()
      if (cyclesRef.current > 0) setTimeout(onComplete, 300)
      cyclesRef.current = 0
      setCycles(0)
    } else {
      runningRef.current = true
      setRunning(true)
      cyclesRef.current = 0
      setCycles(0)
      runCycle(patterns[pattern], 0)
    }
  }

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  return (
    <div className="bg-white border border-[#5B4B8A]/10 rounded-3xl p-8 text-center shadow-sm max-w-2xl mx-auto mb-10">
      <h2 className="font-serif text-2xl text-[#352F3E] mb-1">Breathing Bubble</h2>
      <p className="text-sm text-[#7A7186] mb-5">Breathe in. Let go. You're doing great.</p>

      {/* Pattern selector */}
      <div className="flex gap-2 justify-center flex-wrap mb-6">
        {[["relaxing", "Relaxing 4-7-8"], ["box", "Box 4-4-4-4"], ["calm", "Calm 5-5"]].map(([key, label]) => (
          <button
            key={key}
            onClick={() => { setPattern(key); stop() }}
            className={`text-xs px-4 py-2 rounded-full border transition-colors ${
              pattern === key
                ? "bg-[#5B4B8A] text-white border-[#5B4B8A]"
                : "text-[#7A7186] border-[#C9BDE0] hover:border-[#5B4B8A]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Bubble */}
      <div className="relative w-48 h-48 mx-auto mb-4">
        <div className="absolute inset-[-12px] rounded-full border-2 border-dashed border-[#DDD4EC]/50 animate-spin" style={{ animationDuration: "14s" }} />
        <div
          className={`w-48 h-48 rounded-full flex items-center justify-center text-white font-medium transition-transform shadow-lg ${scale}`}
          style={{
            background: "radial-gradient(circle at 35% 35%, #EDE8F5, #9683B2, #7E6B9B)",
            transitionDuration: phase.includes("in") ? "4s" : phase.includes("out") ? "8s" : "0.3s",
            transitionTimingFunction: "ease-in-out",
          }}
        >
          {phase}
        </div>
      </div>

      <p className="text-sm text-[#7A7186] mb-4 min-h-5">Cycles: {cycles}</p>

      <div className="flex gap-3 justify-center flex-wrap">
        <button
          onClick={toggle}
          className="bg-[#5B4B8A] text-white px-6 py-3 rounded-full font-medium text-sm hover:bg-[#4A3568] transition-colors"
        >
          {running ? "End Session" : "Begin Breathing →"}
        </button>
      </div>
    </div>
  )
}

// ── GRATITUDE GARDEN ──────────────────────────────────────────
function GratitudeGarden() {
  const [input, setInput] = useState("")
  const [items, setItems] = useState<string[]>([])
  const flowers = ["🌸","🌷","🌻","🌺","🌹","🪻","💐","🌼","🪷","🌿","🍀","🌾"]

  const plant = () => {
    const text = input.trim()
    if (!text) return
    setItems(prev => [...prev, text])
    setInput("")
  }

  return (
    <div className="bg-white border border-[#5B4B8A]/10 rounded-3xl p-8 text-center shadow-sm max-w-2xl mx-auto mb-10">
      <h2 className="font-serif text-2xl text-[#352F3E] mb-1">Gratitude Garden</h2>
      <p className="text-sm text-[#7A7186] mb-5">Name something you're grateful for and watch your garden grow.</p>

      <div className="flex gap-3 max-w-md mx-auto mb-5 flex-wrap justify-center">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && plant()}
          placeholder="I'm grateful for…"
          maxLength={40}
          className="flex-1 min-w-[200px] px-4 py-3 rounded-full border border-[#C9BDE0] text-sm text-[#352F3E] outline-none focus:border-[#5B4B8A] bg-[#FDFBFF]"
        />
        <button
          onClick={plant}
          className="bg-[#5B4B8A] text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-[#4A3568] transition-colors whitespace-nowrap"
        >
          Plant 🌸
        </button>
      </div>

      <div className="min-h-28 flex flex-wrap justify-center gap-4 p-6 bg-[#5B4B8A]/[0.02] rounded-2xl border-2 border-dashed border-[#C9BDE0] mb-3">
        {items.length === 0 ? (
          <p className="text-[#C9BDE0] text-sm self-center">Your garden is waiting for its first seed…</p>
        ) : (
          items.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-4xl">{flowers[i % flowers.length]}</span>
              <span className="text-xs text-[#7A7186] max-w-[76px] truncate">{item}</span>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <p className="text-sm text-[#7A7186]">
          {items.length} bloom{items.length !== 1 ? "s" : ""} of gratitude 🌿
        </p>
      )}
    </div>
  )
}

// ── MOOD MEMORY ───────────────────────────────────────────────
function MoodMemory({ onComplete }: { onComplete: () => void }) {
  const EMOJIS = ["😊","😌","🥰","😤","😢","😎"]
  const [cards, setCards] = useState<{ id: number; emoji: string; state: "down"|"flipped"|"matched" }[]>([])
  const [flipped, setFlipped] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matched, setMatched] = useState(0)
  const [locked, setLocked] = useState(false)
  const [won, setWon] = useState(false)

  const init = useCallback(() => {
    const pairs = [...EMOJIS, ...EMOJIS]
    const shuffled = pairs.sort(() => Math.random() - 0.5)
    setCards(shuffled.map((emoji, id) => ({ id, emoji, state: "down" })))
    setFlipped([]); setMoves(0); setMatched(0); setLocked(false); setWon(false)
  }, [])

  useEffect(() => { init() }, [init])

  const flip = (id: number) => {
    if (locked || won) return
    const card = cards[id]
    if (!card || card.state !== "down") return
    if (flipped.length === 1 && flipped[0] === id) return

    const newFlipped = [...flipped, id]
    setCards(prev => prev.map(c => c.id === id ? { ...c, state: "flipped" } : c))
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(m => m + 1)
      setLocked(true)
      const [a, b] = newFlipped
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === a || c.id === b) ? { ...c, state: "matched" } : c))
          const newMatched = matched + 1
          setMatched(newMatched)
          setFlipped([])
          setLocked(false)
          if (newMatched === EMOJIS.length) {
            setWon(true)
            setTimeout(onComplete, 800)
          }
        }, 300)
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === a || c.id === b) ? { ...c, state: "down" } : c))
          setFlipped([])
          setLocked(false)
        }, 900)
      }
    }
  }

  return (
    <div className="bg-white border border-[#5B4B8A]/10 rounded-3xl p-8 text-center shadow-sm max-w-2xl mx-auto mb-10">
      <h2 className="font-serif text-2xl text-[#352F3E] mb-1">Mood Memory</h2>
      <p className="text-sm text-[#7A7186] mb-4">Match the blooms. Quiet your mind.</p>

      <div className="flex justify-center gap-10 mb-4 text-sm text-[#7A7186]">
        <span>Moves: <strong className="text-[#352F3E]">{moves}</strong></span>
        <span>Pairs: <strong className="text-[#352F3E]">{matched}</strong> / {EMOJIS.length}</span>
      </div>

      <div className="grid grid-cols-4 gap-2 max-w-[300px] mx-auto mb-4">
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => flip(card.id)}
            className={`aspect-square rounded-2xl border-2 flex items-center justify-center text-3xl transition-all ${
              card.state === "matched"
                ? "bg-[#E5F0E3] border-[#A8C5A0] cursor-default"
                : card.state === "flipped"
                ? "bg-white border-[#B8A9CD]"
                : "bg-[#EDE8F5] border-[#DDD4EC] hover:border-[#9683B2]"
            }`}
          >
            {card.state !== "down" ? card.emoji : "💜"}
          </button>
        ))}
      </div>

      {won && (
        <div className="mb-4">
          <p className="font-serif text-lg text-[#352F3E]">Beautiful work! 🎉</p>
          <p className="text-sm text-[#7A7186]">All {EMOJIS.length} pairs found in {moves} moves!</p>
        </div>
      )}

      <button
        onClick={init}
        className="border border-[#C9BDE0] text-[#564D63] px-5 py-2 rounded-full text-sm hover:border-[#5B4B8A] transition-colors"
      >
        New Game
      </button>
    </div>
  )
}

// ── AFFIRMATION SPIN ──────────────────────────────────────────
function AffirmationSpin() {
  const affirmations: Record<string, string[]> = {
    strength: [
      "You are stronger than you think, and braver than you feel.",
      "You've survived 100% of your hardest days. That's incredible.",
      "Your struggles don't define you — your courage does.",
      "It's okay to rest. Strength isn't about never stopping.",
      "You are worthy of good things, even on hard days.",
      "Every small step you take is a victory worth celebrating.",
    ],
    calm: [
      "This moment is enough. You are enough.",
      "Breathe in peace. Breathe out what you can't control.",
      "You don't need to have it all figured out right now.",
      "Be gentle with yourself — you're doing the best you can.",
      "Let go of perfection. Progress is beautiful.",
      "Your calm is your superpower. Protect it.",
    ],
    joy: [
      "There is joy waiting for you — even in small moments.",
      "You deserve laughter, lightness, and love.",
      "Today has something good in it, even if it's tiny.",
      "Your smile matters more than you know.",
      "Let yourself feel the good. You've earned it.",
      "Happiness isn't selfish — it's necessary.",
    ],
    growth: [
      "You're not behind. You're on your own timeline.",
      "Every ending holds the seed of a new beginning.",
      "Growth isn't always visible, but it's always happening.",
      "You're allowed to change your mind, your path, your story.",
      "The fact that you're trying means you're growing.",
      "Who you're becoming is worth the wait.",
    ],
  }

  const [cat, setCat] = useState("all")
  const [text, setText] = useState("Press the button to receive your affirmation ✨")
  const [saved, setSaved] = useState(false)
  const lastIdx = useRef(-1)

  const spin = () => {
    const pool = cat === "all"
      ? Object.values(affirmations).flat()
      : affirmations[cat] ?? []
    if (!pool.length) return
    let idx: number
    do { idx = Math.floor(Math.random() * pool.length) } while (idx === lastIdx.current && pool.length > 1)
    lastIdx.current = idx
    setText(`"${pool[idx]}"`)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const cats = [["all","All"],["strength","Strength"],["calm","Calm"],["joy","Joy"],["growth","Growth"]]

  return (
    <div className="bg-white border border-[#5B4B8A]/10 rounded-3xl p-8 text-center shadow-sm max-w-2xl mx-auto mb-10">
      <h2 className="font-serif text-2xl text-[#352F3E] mb-1">Affirmation Spin</h2>
      <p className="text-sm text-[#7A7186] mb-5">A gentle reminder, just for you.</p>

      <div className="flex gap-2 justify-center flex-wrap mb-5">
        {cats.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setCat(key)}
            className={`text-xs px-4 py-2 rounded-full border transition-colors ${
              cat === key
                ? "bg-[#5B4B8A] text-white border-[#5B4B8A]"
                : "text-[#7A7186] border-[#C9BDE0] hover:border-[#5B4B8A]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="min-h-28 flex items-center justify-center p-8 mb-5 rounded-2xl bg-[#5B4B8A]/[0.03] border border-[#DDD4EC]">
        <p className="font-serif text-xl text-[#352F3E] leading-relaxed italic max-w-sm">{text}</p>
      </div>

      <button
        onClick={spin}
        className="bg-[#5B4B8A] text-white px-6 py-3 rounded-full font-medium text-sm hover:bg-[#4A3568] transition-colors mb-3"
      >
        ✨ New Affirmation
      </button>

      <p className={`text-sm text-[#A8C5A0] transition-opacity duration-300 ${saved ? "opacity-100" : "opacity-0"}`}>
        💜 Saved to your heart
      </p>
    </div>
  )
}

// ── MAIN PAGE ─────────────────────────────────────────────────
export default function GamesPage() {
  const [mood, setMood] = useState<{ show: boolean; title: string; cb: (s: number) => void }>({
    show: false, title: "", cb: () => {}
  })

  const showMood = (title: string, cb: (s: number) => void) => {
    setMood({ show: true, title, cb })
  }

  const submitMood = async (score: number) => {
    mood.cb(score)
    setMood({ show: false, title: "", cb: () => {} })
  }

  const gameCards = [
    { emoji:"🫧", title:"Breathing Bubble", time:"3-5 min", desc:"Follow the bubble to calm your breath with guided patterns.", href:"#breathing" },
    { emoji:"🌱", title:"Gratitude Garden", time:"2-5 min", desc:"Plant a flower for each thing you're grateful for today.", href:"#garden" },
    { emoji:"🌸", title:"Mood Memory",      time:"2-4 min", desc:"Match calming emoji pairs. A gentle focus exercise.", href:"#memory" },
    { emoji:"✨", title:"Affirmation Spin", time:"1 min",   desc:"Receive a gentle reminder of your strength and worth.", href:"#affirm" },
  ]

  return (
    <>
      <Navbar />

      <MoodOverlay show={mood.show} title={mood.title} onSubmit={submitMood} />

      {/* Hero */}
      <section className="pt-20 pb-10 px-6 text-center bg-gradient-to-b from-[#F5F1FA] to-[#FDFBFF]">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#9683B2] mb-4">Wellness Games</p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium text-[#352F3E] leading-tight mb-4 tracking-tight">
          A few minutes of calm<br />can change your whole day.
        </h1>
        <p className="text-base text-[#7A7186] max-w-md mx-auto">
          Gentle games to help you breathe, focus, and feel lighter.
        </p>
      </section>

      {/* Game cards nav */}
      <section className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gameCards.map(card => (
            <a
              key={card.title}
              href={card.href}
              className="bg-white border border-[#5B4B8A]/10 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#5B4B8A]/25 transition-all no-underline"
            >
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#9683B2] bg-[#EDE8F5] px-3 py-1 rounded-full mb-3">
                {card.time}
              </span>
              <h3 className="font-serif text-base font-medium text-[#352F3E] mb-1">
                {card.emoji} {card.title}
              </h3>
              <p className="text-xs text-[#7A7186] leading-relaxed">{card.desc}</p>
              <p className="text-xs text-[#5B4B8A] font-medium mt-2">Jump to game ↓</p>
            </a>
          ))}
        </div>
      </section>

      {/* Games */}
      <div className="max-w-3xl mx-auto px-6">
        <section id="breathing" className="pt-4">
          <BreathingGame onComplete={() => showMood("How do you feel after breathing?", async (s) => await logGame("breathing-exercise", { moodScore: s }))} />
        </section>

        <section id="garden" className="pt-4">
          <GratitudeGarden />
        </section>

        <section id="memory" className="pt-4">
          <MoodMemory onComplete={() => showMood("Nice work! How are you feeling?", async (s) => await logGame("mood-memory", { moodScore: s }))} />
        </section>

        <section id="affirm" className="pt-4">
          <AffirmationSpin />
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#352F3E] text-white/75 text-center py-8 px-4 text-xs mt-12">
        <p className="font-serif text-sm text-white mb-1">
          Bloom<span className="text-[#C9BDE0]">Better</span>
        </p>
        <p>© 2026 BloomBetter. Built with care by people who care.</p>
      </footer>
    </>
  )
}
