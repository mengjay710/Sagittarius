import { useState, useEffect, useRef, useId, type ReactNode } from "react"
import avatarImg from "@/imports/image.png"

/* ─── Intersection hook — fires every time section enters & leaves ─── */
function useSection(threshold = 0.55) {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setActive(e.isIntersecting),
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, active }
}

/* ─── Animated number counter ─── */
function CountUp({ to, suffix = "", active }: { to: number; suffix?: string; active: boolean }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) { setVal(0); return }
    let start = 0
    const step = Math.ceil(to / 40)
    const t = setInterval(() => {
      start += step
      if (start >= to) { setVal(to); clearInterval(t) }
      else setVal(start)
    }, 30)
    return () => clearInterval(t)
  }, [active, to])
  return <>{val}{suffix}</>
}

/* ─── Ornate Sagittarius emblem (SVG) ─── */
function SagittariusGlyph({
  size = "clamp(6rem, 20vw, 14rem)",
  variant = "hero",
}: {
  size?: string
  color?: string
  variant?: "hero" | "small"
}) {
  const uid = useId().replace(/:/g, "")

  return (
    <span
      className={`sag-glyph${variant === "hero" ? " sag-glyph--hero" : ""}`}
      style={{ fontSize: size, lineHeight: 1 }}
      aria-hidden="true"
    >
      {variant === "hero" && (
        <>
          <span className="sag-halo sag-halo--outer" />
          <span className="sag-halo sag-halo--mid" />
          <span className="sag-halo sag-halo--core" />
        </>
      )}
      <span className={variant === "hero" ? "sag-glyph-spin" : undefined}>
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id={`${uid}-orb`} cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#a78bfa" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1e1035" stopOpacity="0.85" />
          </radialGradient>
          <linearGradient id={`${uid}-gold`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="45%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id={`${uid}-violet`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.5" />
          </linearGradient>
          <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer zodiac ring */}
        <circle cx="60" cy="60" r="54" stroke={`url(#${uid}-violet)`} strokeWidth="1.2" opacity="0.55" />
        <circle cx="60" cy="60" r="48" stroke="#fbbf24" strokeWidth="0.6" opacity="0.25" strokeDasharray="3 5" />

        {/* Ring tick marks */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 - 90) * (Math.PI / 180)
          const x1 = 60 + Math.cos(a) * 50
          const y1 = 60 + Math.sin(a) * 50
          const x2 = 60 + Math.cos(a) * 54
          const y2 = 60 + Math.sin(a) * 54
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#c4b5fd"
              strokeWidth={i % 3 === 0 ? 1.4 : 0.7}
              opacity={i % 3 === 0 ? 0.7 : 0.35}
              strokeLinecap="round"
            />
          )
        })}

        {/* Constellation dots */}
        {[
          [22, 28], [88, 24], [94, 72], [18, 78], [38, 14], [72, 92],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 1.4 : 1} fill="#e9d5ff" opacity={0.35 + (i % 3) * 0.15} />
        ))}

        {/* Inner orb */}
        <circle cx="60" cy="60" r="36" fill={`url(#${uid}-orb)`} stroke="url(#${uid}-gold)" strokeWidth="1.5" opacity="0.95" />

        {/* Decorative bow arc */}
        <path
          d="M 28 78 Q 38 52 52 44"
          stroke={`url(#${uid}-violet)`}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M 26 80 Q 36 50 50 42"
          stroke="#c4b5fd"
          strokeWidth="0.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />

        {/* Bow string */}
        <line x1="28" y1="78" x2="52" y2="44" stroke="#a78bfa" strokeWidth="0.7" opacity="0.4" strokeLinecap="round" />

        {/* Main emblem group */}
        <g filter={`url(#${uid}-glow)`}>
          {/* Arrow shaft */}
          <line
            x1="34" y1="82" x2="78" y2="38"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line
            x1="34" y1="82" x2="78" y2="38"
            stroke="#fef3c7"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Arrowhead */}
          <path
            d="M 78 38 L 88 28 M 78 38 L 92 38 M 78 38 L 84 48"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Crossbar at tip (classic ♐ mark) */}
          <line x1="70" y1="30" x2="86" y2="30" stroke={`url(#${uid}-gold)`} strokeWidth="3" strokeLinecap="round" />
          <line x1="78" y1="22" x2="78" y2="36" stroke={`url(#${uid}-gold)`} strokeWidth="3" strokeLinecap="round" />

          {/* Fletching */}
          <path
            d="M 34 82 L 28 76 M 34 82 L 30 86 M 34 82 L 38 88"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
        </g>

        {/* Four-point stars */}
        {[
          [60, 18, 5], [96, 52, 4], [24, 52, 3.5], [60, 98, 4],
        ].map(([cx, cy, s], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`} opacity={0.5 + i * 0.1}>
            <path
              d={`M 0 ${-s} L ${s * 0.28} ${-s * 0.28} L ${s} 0 L ${s * 0.28} ${s * 0.28} L 0 ${s} L ${-s * 0.28} ${s * 0.28} L ${-s} 0 L ${-s * 0.28} ${-s * 0.28} Z`}
              fill="#fde68a"
            />
          </g>
        ))}

        {/* Center sparkle */}
        <circle cx="78" cy="38" r="2.2" fill="#fff" opacity="0.85" />
        <circle cx="78" cy="38" r="5" fill="#fbbf24" opacity="0.15" />
      </svg>
      </span>
    </span>
  )
}

/* ─── Jupiter planet visual (SVG) ─── */
function JupiterPlanet({ active }: { active: boolean }) {
  const uid = useId().replace(/:/g, "")

  return (
    <div className={`jupiter-visual${active ? " is-active" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`${uid}-sphere`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="30%" stopColor="#d97706" />
            <stop offset="62%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </radialGradient>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0" />
            <stop offset="85%" stopColor="#fbbf24" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`${uid}-clip`}>
            <circle cx="110" cy="110" r="58" />
          </clipPath>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Pulse rings */}
        {[1, 2, 3].map(n => (
          <circle
            key={n}
            cx="110" cy="110" r={58 + n * 22}
            stroke="#fbbf24"
            strokeWidth="1"
            opacity={0.12 / n}
            className="jupiter-pulse-ring"
            style={{ animationDelay: `${n * 0.5}s` }}
          />
        ))}

        {/* Ambient halo */}
        <circle cx="110" cy="110" r="90" fill={`url(#${uid}-halo)`} />

        {/* Orbital ring */}
        <ellipse
          cx="110" cy="110" rx="92" ry="28"
          stroke="#fbbf24" strokeWidth="1.5" opacity="0.28"
          transform="rotate(-18 110 110)"
        />
        <ellipse
          cx="110" cy="110" rx="88" ry="24"
          stroke="#fde68a" strokeWidth="0.6" opacity="0.15"
          transform="rotate(-18 110 110)"
        />

        {/* Planet body */}
        <circle cx="110" cy="110" r="58" fill={`url(#${uid}-sphere)`} />
        <circle cx="110" cy="110" r="58" stroke="rgba(251,191,36,0.45)" strokeWidth="1.5" />

        {/* Atmospheric bands */}
        <g clipPath={`url(#${uid}-clip)`} opacity="0.55">
          {[
            [52, 14, "#78350f"], [66, 10, "#b45309"], [76, 8, "#92400e"],
            [84, 12, "#d97706"], [96, 7, "#a16207"], [103, 9, "#ca8a04"],
            [112, 11, "#92400e"], [123, 8, "#b45309"], [131, 10, "#78350f"],
            [141, 13, "#451a03"], [154, 16, "#292524"],
          ].map(([y, h, c], i) => (
            <rect key={i} x="52" y={y} width="116" height={h} fill={c} opacity={0.35 + (i % 3) * 0.15} />
          ))}
          {/* Great Red Spot */}
          <ellipse cx="138" cy="108" rx="16" ry="10" fill="#dc2626" opacity="0.45" />
          <ellipse cx="136" cy="106" rx="8" ry="5" fill="#ef4444" opacity="0.3" />
        </g>

        {/* Highlight */}
        <ellipse cx="88" cy="88" rx="22" ry="14" fill="#fff" opacity="0.12" transform="rotate(-25 88 88)" />

        {/* Jupiter symbol */}
        <g filter={`url(#${uid}-glow)`} stroke="#fef3c7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <line x1="110" y1="82" x2="110" y2="138" />
          <line x1="88" y1="108" x2="132" y2="108" />
          <path d="M 88 108 Q 72 108 72 96 Q 72 84 88 84" />
        </g>
        <g stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.5">
          <line x1="110" y1="82" x2="110" y2="138" />
          <path d="M 88 108 Q 72 108 72 96 Q 72 84 88 84" />
        </g>

        {/* Orbiting moon */}
        <g className="jupiter-orbit">
          <circle cx="110" cy="110" r="82" fill="none" />
          <circle cx="192" cy="110" r="5" fill="#fde68a">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 110 110"
              to="360 110 110"
              dur="8s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
        <circle cx="192" cy="110" r="8" fill="#fbbf24" opacity="0.15">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 110 110"
            to="360 110 110"
            dur="8s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  )
}

/* ─── Stars (memoised so they don't re-render) ─── */
const STARS = Array.from({ length: 80 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  s: Math.random() * 1.6 + 0.3,
  d: Math.random() * 4 + 2,
  o: Math.random() * 0.4 + 0.1,
  delay: Math.random() * 4,
}))

/* ─── Shooting stars — canvas, smooth tail follows velocity ─── */
type MeteorTint = "white" | "gold" | "violet"

type Meteor = {
  x: number
  y: number
  vx: number
  vy: number
  baseLen: number
  life: number
  decay: number
  tint: MeteorTint
  width: number
}

const METEOR_TINTS: Record<MeteorTint, { head: string; mid: string; glow: string }> = {
  white: { head: "255,255,255", mid: "210,225,255", glow: "255,255,255" },
  gold: { head: "253,230,138", mid: "251,191,36", glow: "251,191,36" },
  violet: { head: "233,213,255", mid: "167,139,250", glow: "196,181,253" },
}

function createMeteor(w: number, h: number): Meteor {
  const fromRight = Math.random() < 0.28
  const speed = 0.16 + Math.random() * 0.12
  // Slight diagonal — not flat horizontal
  const angle = fromRight
    ? Math.PI * (0.52 + Math.random() * 0.14)
    : Math.PI * (0.1 + Math.random() * 0.14)

  return {
    x: fromRight ? w * (0.55 + Math.random() * 0.45) : -30 - Math.random() * 100,
    y: h * (0.04 + Math.random() * 0.42),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    baseLen: 65 + Math.random() * 85,
    life: 1,
    decay: 0.00028 + Math.random() * 0.00022,
    tint: Math.random() < 0.32 ? "gold" : Math.random() < 0.22 ? "violet" : "white",
    width: 0.9 + Math.random() * 0.9,
  }
}

function drawMeteor(ctx: CanvasRenderingContext2D, m: Meteor) {
  const speed = Math.hypot(m.vx, m.vy) || 1
  const nx = m.vx / speed
  const ny = m.vy / speed
  const len = m.baseLen * Math.pow(m.life, 1.15)
  const tailX = m.x - nx * len
  const tailY = m.y - ny * len
  const colors = METEOR_TINTS[m.tint]
  const alpha = m.life * 0.72

  const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y)
  grad.addColorStop(0, `rgba(${colors.mid}, 0)`)
  grad.addColorStop(0.45, `rgba(${colors.mid}, ${alpha * 0.35})`)
  grad.addColorStop(0.85, `rgba(${colors.head}, ${alpha * 0.85})`)
  grad.addColorStop(1, `rgba(${colors.head}, ${alpha})`)

  ctx.save()
  ctx.strokeStyle = grad
  ctx.lineWidth = m.width * (0.35 + m.life * 0.65)
  ctx.lineCap = "round"
  ctx.beginPath()
  ctx.moveTo(tailX, tailY)
  ctx.lineTo(m.x, m.y)
  ctx.stroke()

  ctx.shadowBlur = 8 * m.life
  ctx.shadowColor = `rgba(${colors.glow}, ${alpha * 0.8})`
  ctx.fillStyle = `rgba(${colors.head}, ${alpha})`
  ctx.beginPath()
  ctx.arc(m.x, m.y, 1.6 * (0.4 + m.life * 0.6), 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function ShootingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const meteorsRef = useRef<Meteor[]>([])
  const spawnTimerRef = useRef(0)
  const nextSpawnRef = useRef(1800 + Math.random() * 2000)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let last = performance.now()
    let running = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    const loop = (now: number) => {
      if (!running) return
      const dt = Math.min(now - last, 32)
      last = now

      const w = window.innerWidth
      const h = window.innerHeight

      spawnTimerRef.current += dt
      if (spawnTimerRef.current >= nextSpawnRef.current && meteorsRef.current.length < 3) {
        meteorsRef.current.push(createMeteor(w, h))
        spawnTimerRef.current = 0
        nextSpawnRef.current = 1600 + Math.random() * 2400
      }

      ctx.clearRect(0, 0, w, h)

      meteorsRef.current = meteorsRef.current.filter((m) => {
        // Gentle gravity — tail angle shifts naturally over time
        m.vy += 0.000018 * dt
        m.x += m.vx * dt
        m.y += m.vy * dt
        m.life -= m.decay * dt

        if (m.life <= 0) return false
        if (m.x < -200 || m.x > w + 200 || m.y > h + 120) return false

        drawMeteor(ctx, m)
        return true
      })

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="ambient-layer ambient-meteors"
      aria-hidden="true"
    />
  )
}

function StarField() {
  return (
    <div className="ambient-layer ambient-stars">
      {STARS.map((s, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${s.x}%`, top: `${s.y}%`,
          width: `${s.s}px`, height: `${s.s}px`,
          borderRadius: "50%",
          background: "white",
          opacity: s.o,
          animation: `twinkle ${s.d}s ease-in-out infinite ${s.delay}s`,
        }} />
      ))}
    </div>
  )
}

/* ─── Scroll progress dots ─── */
function Dots({ count, current }: { count: number; current: number }) {
  return (
    <div style={{
      position: "fixed", right: "28px", top: "50%",
      transform: "translateY(-50%)",
      zIndex: 100,
      display: "flex", flexDirection: "column", gap: "10px",
    }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} style={{
          width: i === current ? "6px" : "5px",
          height: i === current ? "20px" : "5px",
          borderRadius: "3px",
          background: i === current ? "#fbbf24" : "rgba(255,255,255,0.2)",
          transition: "all 0.4s cubic-bezier(0.22,0.61,0.36,1)",
        }} />
      ))}
    </div>
  )
}

/* ─── Section wrapper ─── */
function Section({
  children,
  onVisible,
  bg,
  id,
}: {
  children: (active: boolean) => ReactNode
  onVisible?: () => void
  bg?: string
  id: string
}) {
  const { ref, active } = useSection()
  const notified = useRef(false)
  useEffect(() => {
    if (active && !notified.current) { onVisible?.(); notified.current = true }
    if (!active) notified.current = false
  }, [active, onVisible])
  return (
    <section
      id={id}
      ref={ref as React.RefObject<HTMLElement>}
      className="snap-section"
      style={{ background: bg ?? "transparent" }}
    >
      {children(active)}
    </section>
  )
}

/* ─── Shorthand for animated element ─── */
function A({
  active, anim, delay, style, className, children,
}: {
  active: boolean
  anim: string
  delay?: string
  style?: React.CSSProperties
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={`anim ${anim}${active ? " in" : ""}${delay ? ` ${delay}` : ""}${className ? ` ${className}` : ""}`}
      style={style}
    >
      {children}
    </div>
  )
}

/* ═══════════════════════════════════════════
   APP
═══════════════════════════════════════════ */
export default function App() {
  const [current, setCurrent] = useState(0)
  const TOTAL = 6

  // Track which section is visible via scroll position
  const stageRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const onScroll = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight)
      setCurrent(Math.min(idx, TOTAL - 1))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [])

  /* shared section bg */
  const bg = "transparent"

  return (
    <>
      <StarField />
      <ShootingStars />
      <Dots count={TOTAL} current={current} />

      <div ref={stageRef} className="scroll-stage" style={{ position: "relative", zIndex: 1 }}>

        {/* ══════════ 01 · INTRO ══════════ */}
        <Section id="s1" bg={bg}>
          {(active) => (
            <div style={{
              height: "100%",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              textAlign: "center",
              background: "radial-gradient(ellipse at 50% 60%, rgba(109,40,217,0.22) 0%, transparent 70%)",
            }}>
              <A active={active} anim="glyph-in" className="intro-glyph">
                <SagittariusGlyph />
              </A>
              <A active={active} anim="slide-up" delay="d2" style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: "clamp(2rem, 8vw, 5rem)",
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "0.1em",
                marginTop: "8px",
                textShadow: "0 2px 24px rgba(109,40,217,0.5)",
              }}>
                射手座
              </A>
              <A active={active} anim="fade-in" delay="d4" style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(0.7rem, 2vw, 1rem)",
                letterSpacing: "8px",
                color: "#c4b5fd",
                marginTop: "20px",
              }}>
                SAGITTARIUS · NOV 23 — DEC 21
              </A>
            </div>
          )}
        </Section>

        {/* ══════════ 02 · AVATAR ══════════ */}
        <Section id="s2" bg={bg}>
          {(active) => (
            <div className="s2-inner">
              {/* Photo — desktop: left column · mobile: full-screen haze bg */}
              <A active={active} anim="clip-up" className="s2-photo">
                <img
                  src={avatarImg}
                  alt=""
                  aria-hidden="true"
                  className="hero-photo s2-photo-img"
                />
                <div className="s2-photo-shade-right" />
                <div className="s2-photo-shade-vignette" />
                <div className="s2-photo-haze" />
              </A>

              {/* Text */}
              <div className="s2-text">
                <A active={active} anim="slide-left" delay="d2" style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "clamp(0.65rem, 1.5vw, 0.85rem)",
                  letterSpacing: "6px",
                  color: "#a89bc4",
                  marginBottom: "20px",
                  display: "block",
                }}>
                  THE ARCHER
                </A>
                <A active={active} anim="slide-left" delay="d2" style={{
                  fontFamily: "'Cinzel Decorative', serif",
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  fontWeight: 900,
                  lineHeight: 1.1,
                  color: "#ffffff",
                  display: "block",
                  marginBottom: "28px",
                  textShadow: "0 2px 20px rgba(0,0,0,0.55)",
                }}>
                  她，<br />弹着吉他<br />的弓手
                </A>
                <A active={active} anim="fade-in" delay="d4" style={{
                  fontSize: "clamp(0.85rem, 1.8vw, 1rem)",
                  color: "#d4c8ea",
                  lineHeight: 2,
                  display: "block",
                  maxWidth: "380px",
                  textShadow: "0 1px 12px rgba(0,0,0,0.45)",
                }}>
                  射手座的灵魂总在路上——<br />
                  哪怕「路上」指的是床到厨房那两米。
                </A>
              </div>
            </div>
          )}
        </Section>

        {/* ══════════ 03 · FIRE ══════════ */}
        <Section id="s3" bg={bg}>
          {(active) => (
            <div style={{
              height: "100%",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              textAlign: "center",
              background: active
                ? "radial-gradient(ellipse at 50% 80%, rgba(234,88,12,0.2) 0%, rgba(109,40,217,0.1) 50%, transparent 100%)"
                : "transparent",
              transition: "background 1.2s ease",
            }}>
              <A active={active} anim="scale-fade" style={{ fontSize: "clamp(5rem, 15vw, 10rem)", lineHeight: 1, marginBottom: "16px" }}>
                🔥
              </A>
              <A active={active} anim="slide-up" delay="d2" style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: "clamp(2.5rem, 8vw, 6rem)",
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "0.05em",
              }}>
                火象星座
              </A>
              <A active={active} anim="fade-in" delay="d3" style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(0.7rem, 2vw, 1rem)",
                letterSpacing: "5px",
                color: "#f97316",
                marginTop: "12px",
              }}>
                FIRE · PASSION · FREEDOM
              </A>

              {/* Trait words */}
              <div style={{
                display: "flex", gap: "clamp(10px, 2vw, 20px)",
                marginTop: "48px", flexWrap: "wrap", justifyContent: "center",
                padding: "0 20px",
              }}>
                {["热情", "直率", "冒险", "乐观", "自由"].map((word, i) => (
                  <A key={word} active={active} anim="bounce-in" delay={`d${i + 2}` as "d2" | "d3" | "d4" | "d5" | "d6"} style={{
                    padding: "10px 22px",
                    border: "1px solid rgba(249,115,22,0.35)",
                    borderRadius: "40px",
                    color: "#fb923c",
                    fontSize: "clamp(0.85rem, 1.8vw, 1rem)",
                    fontFamily: "'Cinzel', serif",
                    letterSpacing: "3px",
                    background: "rgba(234,88,12,0.08)",
                  }}>
                    {word}
                  </A>
                ))}
              </div>
            </div>
          )}
        </Section>

        {/* ══════════ 04 · JUPITER ══════════ */}
        <Section id="s4" bg={bg}>
          {(active) => (
            <div className="s4-inner">
              <div className="s4-ambient" aria-hidden="true" />

              <A active={active} anim="scale-fade" className="s4-planet">
                <JupiterPlanet active={active} />
              </A>

              <div className="s4-content">
                <A active={active} anim="slide-right" className="s4-label">
                  RULING PLANET
                </A>
                <A active={active} anim="slide-right" delay="d2" className="s4-title">
                  木星
                </A>
                <A active={active} anim="fade-in" delay="d3" className="s4-desc">
                  木星主宰扩张与幸运。<br />
                  这解释了为什么射手座总觉得<br />
                  自己随时都要交好运——<br />
                  <span className="s4-desc-note">（虽然好运通常迟到几小时）</span>
                </A>

                <A active={active} anim="slide-right" delay="d4" className="s4-luck-wrap">
                  <div className="s4-luck-card">
                    <span className="s4-luck-label">今日幸运指数</span>
                    <span className="s4-luck-value">
                      <CountUp to={88} suffix="%" active={active} />
                    </span>
                  </div>
                </A>
              </div>
            </div>
          )}
        </Section>

        {/* ══════════ 05 · LETTER ══════════ */}
        <Section id="s5" bg={bg}>
          {(active) => (
            <div className="s5-inner">
              <div className="s5-ambient" aria-hidden="true" />

              <div className="s5-letter">
                <A active={active} anim="fade-in" className="s5-eyebrow">
                  A LETTER TO SAGITTARIUS
                </A>
                <A active={active} anim="slide-up" delay="d2" className="s5-title">
                  致 射手座
                </A>

                <div className="s5-trail-list">
                  {[
                    { text: "你从不掩饰自己的喜欢，", em: "这本身就是一种勇敢。" },
                    { text: "在你身边的人，", em: "总会被你的笑声点亮。" },
                    { text: "你相信远方，也相信此刻——", em: "两种相信，同样珍贵。" },
                    { text: "世界需要更多像你这样，", em: "敢爱敢活的人。" },
                    { text: "你的存在，", em: "本身就在发光。" },
                    { text: "愿你在每一个明天，", em: "都比今天更自由。" },
                    { text: "这宇宙很大，", em: "但你是其中最亮的那颗星。" },
                  ].map((v, i) => (
                    <div key={i} className="s5-row">
                      <div className="s5-node" aria-hidden="true">
                        <span className={`s5-dot${active ? " is-live" : ""}`} style={{ animationDelay: `${i * 0.35}s` }} />
                      </div>
                      <A active={active} anim="verse-in" className="s5-verse">
                        {v.text}<em>{v.em}</em>
                      </A>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Section>

        {/* ══════════ 06 · CLOSE ══════════ */}
        <Section id="s6" bg={bg}>
          {(active) => (
            <div style={{
              height: "100%",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              textAlign: "center",
              padding: "0 10%",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Arrow sweep across background */}
              <A active={active} anim="arrow-sweep" style={{
                position: "absolute",
                top: "50%", left: 0,
                width: "100%",
                height: "1px",
                background: "linear-gradient(to right, transparent, rgba(245,158,11,0.3) 30%, rgba(245,158,11,0.3) 70%, transparent)",
                display: "flex", alignItems: "center",
                pointerEvents: "none",
              }}>
                {/* Arrowhead */}
                <div style={{
                  marginLeft: "auto",
                  marginRight: "10%",
                  width: 0, height: 0,
                  borderLeft: "16px solid rgba(245,158,11,0.5)",
                  borderTop: "8px solid transparent",
                  borderBottom: "8px solid transparent",
                }} />
              </A>

              <A active={active} anim="fade-in" style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(0.65rem, 1.5vw, 0.85rem)",
                letterSpacing: "6px",
                color: "#a89bc4",
                marginBottom: "28px",
              }}>
                THE SAGITTARIAN TRUTH
              </A>

              <A active={active} anim="slide-up" delay="d2" style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: "clamp(1.8rem, 5vw, 3.8rem)",
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.4,
                maxWidth: "700px",
                marginBottom: "32px",
              }}>
                "向往远方，<br />热爱自由，<br />暂时不起床。"
              </A>

              <A active={active} anim="fade-in" delay="d4" style={{
                fontSize: "clamp(0.8rem, 1.8vw, 0.95rem)",
                color: "#c4b5fd",
                letterSpacing: "3px",
                fontFamily: "'Cinzel', serif",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <SagittariusGlyph size="1.1em" variant="small" />
                SAGITTARIUS
              </A>
            </div>
          )}
        </Section>

      </div>
    </>
  )
}
