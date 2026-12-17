import { useEffect, useRef, useState } from 'react'

type NodeState = 'NORMAL' | 'WATCH' | 'ALERT'

const WATCH_ON = 34
const WATCH_OFF = 26
const ALERT_ON = 68
const HISTORY = 280
const STATE_COLOR: Record<NodeState, string> = {
  NORMAL: '#00b4d8',
  WATCH: '#f59e0b',
  ALERT: '#f43f5e',
}

// A simulated sensor node: noisy raw samples, an EMA filter, thresholds and a
// NORMAL / WATCH / ALERT state machine with hysteresis (two readings to alert).
export default function SensorScope() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const eventRef = useRef(0) // injected event strength, decays over time
  const [hud, setHud] = useState({ sample: 0, filtered: 12, state: 'NORMAL' as NodeState })

  const inject = () => { eventRef.current = 1 }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const raw: number[] = new Array(HISTORY).fill(12)
    const filt: number[] = new Array(HISTORY).fill(12)
    const states: NodeState[] = new Array(HISTORY).fill('NORMAL')
    let ema = 12
    let state: NodeState = 'NORMAL'
    let overCount = 0
    let sample = 0
    let last = performance.now()
    let acc = 0
    let hudTick = 0
    let raf = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const step = () => {
      const env = eventRef.current
      eventRef.current = Math.max(0, env - 0.0075)
      const bump = Math.sin(Math.min(1, env) * Math.PI * 0.5) * 105
      const value = Math.max(0, 12 + bump + (Math.random() - 0.5) * 9 + (Math.random() < 0.02 ? 14 : 0))
      ema = ema + 0.16 * (value - ema)
      if (ema > ALERT_ON) overCount += 1
      else overCount = 0
      if (state === 'NORMAL' && ema > WATCH_ON) state = 'WATCH'
      else if (state === 'WATCH' && overCount >= 2) state = 'ALERT'
      else if (state !== 'NORMAL' && ema < WATCH_OFF) state = 'NORMAL'
      else if (state === 'ALERT' && ema < ALERT_ON - 14) state = 'WATCH'
      raw.push(value); raw.shift()
      filt.push(ema); filt.shift()
      states.push(state); states.shift()
      sample += 1
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const padL = 44, padR = 14, padT = 20, padB = 26
      const pw = w - padL - padR
      const ph = h - padT - padB
      const yMax = 140
      const X = (i: number) => padL + (i / (HISTORY - 1)) * pw
      const Y = (v: number) => padT + ph - (Math.min(v, yMax) / yMax) * ph

      // scope grid
      ctx.lineWidth = 1
      ctx.font = '10px JetBrains Mono, monospace'
      ctx.fillStyle = 'rgba(95,143,160,0.9)'
      for (let v = 0; v <= yMax; v += 35) {
        ctx.strokeStyle = 'rgba(0,180,216,0.10)'
        ctx.beginPath(); ctx.moveTo(padL, Y(v)); ctx.lineTo(w - padR, Y(v)); ctx.stroke()
        ctx.textAlign = 'right'
        ctx.fillText(String(v), padL - 8, Y(v) + 3)
        ctx.textAlign = 'left'
      }
      for (let i = 0; i <= 8; i++) {
        const x = padL + (i / 8) * pw
        ctx.strokeStyle = 'rgba(0,180,216,0.07)'
        ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); ctx.stroke()
      }
      ctx.save()
      ctx.translate(9, padT + ph / 2); ctx.rotate(-Math.PI / 2)
      ctx.textAlign = 'center'; ctx.fillText('CO (ppm)', 0, 0)
      ctx.restore()

      // thresholds
      ctx.setLineDash([5, 5])
      ;([[WATCH_ON, 'WATCH', STATE_COLOR.WATCH], [ALERT_ON, 'ALERT', STATE_COLOR.ALERT]] as const).forEach(([v, label, c]) => {
        ctx.strokeStyle = c + '88'
        ctx.beginPath(); ctx.moveTo(padL, Y(v)); ctx.lineTo(w - padR, Y(v)); ctx.stroke()
        ctx.fillStyle = c
        ctx.textAlign = 'right'
        ctx.fillText(label, w - padR - 4, Y(v) - 4)
      })
      ctx.setLineDash([])
      ctx.textAlign = 'left'

      // raw samples as dots
      ctx.fillStyle = 'rgba(232,244,248,0.38)'
      for (let i = 0; i < HISTORY; i += 2) {
        ctx.fillRect(X(i) - 1, Y(raw[i]) - 1, 2, 2)
      }

      // filtered trace, coloured by the state at each sample
      ctx.lineWidth = 2
      ctx.lineJoin = 'round'
      for (let i = 1; i < HISTORY; i++) {
        const c = STATE_COLOR[states[i]]
        ctx.strokeStyle = c
        ctx.shadowColor = c
        ctx.shadowBlur = 8
        ctx.beginPath(); ctx.moveTo(X(i - 1), Y(filt[i - 1])); ctx.lineTo(X(i), Y(filt[i])); ctx.stroke()
      }
      ctx.shadowBlur = 0
      // head marker
      const hc = STATE_COLOR[states[HISTORY - 1]]
      ctx.fillStyle = hc
      ctx.beginPath(); ctx.arc(X(HISTORY - 1), Y(filt[HISTORY - 1]), 3.5, 0, Math.PI * 2); ctx.fill()

      ctx.fillStyle = 'rgba(95,143,160,0.9)'
      ctx.fillText('raw samples', padL, h - 8)
      ctx.fillStyle = hc
      ctx.fillText('— filtered (EMA)', padL + 86, h - 8)
    }

    const frame = (now: number) => {
      acc += Math.min(now - last, 100)
      last = now
      while (acc >= 33) { step(); acc -= 33 }
      draw()
      hudTick += 1
      if (hudTick % 6 === 0) setHud({ sample, filtered: Math.round(ema), state })
      raf = requestAnimationFrame(frame)
    }

    resize()
    const ro = new ResizeObserver(() => { resize(); draw() })
    ro.observe(canvas)
    if (reduce) {
      for (let i = 0; i < 200; i++) {
        if (i === 60) eventRef.current = 1
        step()
      }
      draw()
      setHud({ sample, filtered: Math.round(ema), state })
    } else {
      setTimeout(() => { eventRef.current = 1 }, 1800)
      raf = requestAnimationFrame(frame)
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  const c = STATE_COLOR[hud.state]
  return (
    <div style={{
      border: '1px solid var(--border)', borderRadius: '14px',
      background: 'linear-gradient(180deg, rgba(4,18,20,0.9), rgba(2,13,15,0.9))',
      boxShadow: '0 0 40px rgba(0,180,216,0.08)', overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0.7rem 1rem', borderBottom: '1px solid var(--border)',
        fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--muted)',
      }}>
        <span>ESP32 NODE · simulated stream</span>
        <span style={{ color: c, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: c, boxShadow: `0 0 8px ${c}` }} />
          {hud.state}
        </span>
      </div>
      <canvas ref={canvasRef} onClick={inject} aria-label="Simulated wildfire sensor node signal with filtering and alert states" style={{ width: '100%', height: '300px', display: 'block', cursor: 'crosshair' }} />
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.7rem 1rem', borderTop: '1px solid var(--border)',
        fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--muted)',
      }}>
        <span>sample <b style={{ color: 'var(--text)' }}>{hud.sample.toLocaleString()}</b></span>
        <span>filtered <b style={{ color: 'var(--text)' }}>{hud.filtered} ppm</b></span>
        <button className="scope-btn" onClick={inject}>Inject smoke event</button>
      </div>
    </div>
  )
}
