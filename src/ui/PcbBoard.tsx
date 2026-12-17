import { useEffect, useRef, useState } from 'react'

type Net = {
  id: string
  name: string
  bus: string
  detail: string
  box: [number, number, number, number] // x, y, w, h of the component
  path: [number, number][]              // from the chip pin to the component edge
  speed: number
}

const W = 800
const H = 520
const CHIP = { x: 325, y: 185, w: 150, h: 150 }

const nets: Net[] = [
  { id: 'temp', name: 'TEMP', bus: 'I²C', detail: 'I²C · SCL/SDA · temperature sensor at a fixed address', box: [90, 90, 90, 44], path: [[325, 205], [250, 205], [250, 112], [180, 112]], speed: 0.5 },
  { id: 'imu', name: 'IMU', bus: 'SPI', detail: 'SPI · motion sensor read over a chip-select line', box: [90, 238, 90, 44], path: [[325, 260], [180, 260]], speed: 0.65 },
  { id: 'radio', name: 'RADIO', bus: 'SPI', detail: 'SPI · LoRa radio module for long-range, low-power links', box: [90, 398, 90, 44], path: [[325, 315], [250, 315], [250, 420], [180, 420]], speed: 0.55 },
  { id: 'usb', name: 'USB', bus: 'UART', detail: 'UART · serial console for logs and flashing', box: [620, 90, 90, 44], path: [[475, 205], [550, 205], [550, 112], [620, 112]], speed: 0.6 },
  { id: 'cell', name: 'LOAD CELL', bus: 'ADC', detail: 'ADC · 24-bit converter reading a load cell', box: [620, 238, 90, 44], path: [[475, 260], [620, 260]], speed: 0.45 },
  { id: 'motor', name: 'MOTOR', bus: 'PWM', detail: 'PWM · timer output driving a motor or actuator', box: [620, 398, 90, 44], path: [[475, 315], [550, 315], [550, 420], [620, 420]], speed: 0.7 },
  { id: 'xtal', name: 'XTAL', bus: 'CLK', detail: 'CLK · crystal oscillator that sets the system clock', box: [330, 66, 70, 44], path: [[365, 185], [365, 110]], speed: 0.8 },
  { id: 'led', name: 'LED', bus: 'GPIO', detail: 'GPIO · digital output toggling a status LED', box: [410, 66, 70, 44], path: [[435, 185], [435, 110]], speed: 0.4 },
  { id: 'dbg', name: 'DEBUG', bus: 'SWD', detail: 'SWD · two-wire debug port for breakpoints and flashing', box: [330, 410, 70, 44], path: [[365, 335], [365, 410]], speed: 0.5 },
  { id: 'pwr', name: '3V3', bus: 'PWR', detail: 'PWR · regulator feeding the 3.3 V rail', box: [410, 410, 70, 44], path: [[435, 335], [435, 410]], speed: 0.35 },
]

function lengths(path: [number, number][]) {
  const seg: number[] = []
  let total = 0
  for (let i = 1; i < path.length; i++) {
    const l = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1])
    seg.push(l); total += l
  }
  return { seg, total }
}

function pointAt(path: [number, number][], seg: number[], total: number, t: number): [number, number] {
  let d = ((t % 1) + 1) % 1 * total
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) {
      const f = seg[i] === 0 ? 0 : d / seg[i]
      return [path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f]
    }
    d -= seg[i]
  }
  return path[path.length - 1]
}

export default function PcbBoard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const hoverRef = useRef<string | null>(null)
  const [hover, setHover] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const geo = nets.map((n) => lengths(n.path))
    let raf = 0
    let scale = 1

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      scale = r.width / W
      canvas.height = Math.round(r.width * (H / W) * dpr)
      canvas.width = Math.round(r.width * dpr)
      canvas.style.height = `${r.width * (H / W)}px`
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0)
    }

    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + w, y, x + w, y + h, r)
      ctx.arcTo(x + w, y + h, x, y + h, r)
      ctx.arcTo(x, y + h, x, y, r)
      ctx.arcTo(x, y, x + w, y, r)
      ctx.closePath()
    }

    const draw = (time: number) => {
      const hov = hoverRef.current
      ctx.clearRect(0, 0, W, H)

      // board
      roundRect(8, 8, W - 16, H - 16, 18)
      ctx.fillStyle = 'rgba(3,22,26,0.95)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(0,180,216,0.35)'
      ctx.lineWidth = 1.5
      ctx.stroke()

      // via dots
      ctx.fillStyle = 'rgba(0,180,216,0.10)'
      for (let x = 40; x < W - 20; x += 24) for (let y = 40; y < H - 20; y += 24) ctx.fillRect(x, y, 1.5, 1.5)

      // mounting holes
      ;[[32, 32], [W - 32, 32], [32, H - 32], [W - 32, H - 32]].forEach(([x, y]) => {
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(0,180,216,0.35)'; ctx.lineWidth = 2; ctx.stroke()
        ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(2,13,15,1)'; ctx.fill()
      })

      // traces
      nets.forEach((n) => {
        const on = hov === n.id
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'
        ctx.lineWidth = on ? 4 : 3
        ctx.strokeStyle = on ? '#00d4f5' : 'rgba(0,150,199,0.55)'
        ctx.shadowColor = '#00b4d8'
        ctx.shadowBlur = on ? 14 : 0
        ctx.beginPath()
        n.path.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)))
        ctx.stroke()
        ctx.shadowBlur = 0
      })

      // signal pulses
      if (!reduce) {
        nets.forEach((n, i) => {
          const g = geo[i]
          const on = hov === n.id
          const count = on ? 3 : 1
          for (let k = 0; k < count; k++) {
            const t = (time / 1000) * n.speed * 0.35 + k / count + i * 0.13
            const [x, y] = pointAt(n.path, g.seg, g.total, i % 2 ? 1 - (t % 1) : t)
            ctx.beginPath(); ctx.arc(x, y, on ? 4.5 : 3.2, 0, Math.PI * 2)
            ctx.fillStyle = '#e8f9ff'
            ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 12
            ctx.fill(); ctx.shadowBlur = 0
          }
        })
      }

      // chip pins
      ctx.fillStyle = 'rgba(0,180,216,0.85)'
      for (let i = 0; i < 6; i++) {
        const o = 205 + i * 22
        ctx.fillRect(CHIP.x - 10, o - 3, 10, 6)
        ctx.fillRect(CHIP.x + CHIP.w, o - 3, 10, 6)
        const px = 345 + i * 22
        ctx.fillRect(px - 3, CHIP.y - 10, 6, 10)
        ctx.fillRect(px - 3, CHIP.y + CHIP.h, 6, 10)
      }
      // chip body
      roundRect(CHIP.x, CHIP.y, CHIP.w, CHIP.h, 8)
      ctx.fillStyle = '#061014'; ctx.fill()
      ctx.strokeStyle = hov === 'chip' ? '#00d4f5' : 'rgba(0,180,216,0.6)'
      ctx.lineWidth = 2; ctx.stroke()
      ctx.beginPath(); ctx.arc(CHIP.x + 16, CHIP.y + 16, 4, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(0,180,216,0.7)'; ctx.fill()
      ctx.textAlign = 'center'
      ctx.fillStyle = '#e8f4f8'
      ctx.font = '600 24px JetBrains Mono, monospace'
      ctx.fillText('MCU', CHIP.x + CHIP.w / 2, CHIP.y + 74)
      ctx.fillStyle = '#5f8fa0'
      ctx.font = '13px JetBrains Mono, monospace'
      ctx.fillText('ESP32-class', CHIP.x + CHIP.w / 2, CHIP.y + 96)
      ctx.fillText('firmware: C / C++', CHIP.x + CHIP.w / 2, CHIP.y + 114)

      // components
      nets.forEach((n) => {
        const [x, y, w, h] = n.box
        const on = hov === n.id
        roundRect(x, y, w, h, 6)
        ctx.fillStyle = on ? 'rgba(0,180,216,0.22)' : '#061014'
        ctx.fill()
        ctx.strokeStyle = on ? '#00d4f5' : 'rgba(0,180,216,0.5)'
        ctx.lineWidth = on ? 2 : 1.5
        ctx.stroke()
        ctx.fillStyle = '#e8f4f8'
        ctx.font = '600 14px JetBrains Mono, monospace'
        ctx.fillText(n.name, x + w / 2, y + 21)
        ctx.fillStyle = on ? '#00d4f5' : '#5f8fa0'
        ctx.font = '12px JetBrains Mono, monospace'
        ctx.fillText(n.bus, x + w / 2, y + 37)
      })

      // silkscreen
      ctx.textAlign = 'left'
      ctx.fillStyle = 'rgba(95,143,160,0.75)'
      ctx.font = '12px JetBrains Mono, monospace'
      ctx.fillText('LSK-1  REV A', 28, H - 56)
      ctx.fillText('3V3  GND', W - 108, H - 56)
    }

    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop) }
    resize()
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(0) })
    ro.observe(canvas)
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  const onMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * W
    const y = ((e.clientY - r.top) / r.height) * H
    let found: string | null = null
    for (const n of nets) {
      const [bx, by, bw, bh] = n.box
      if (x >= bx - 6 && x <= bx + bw + 6 && y >= by - 6 && y <= by + bh + 6) { found = n.id; break }
    }
    if (!found && x >= CHIP.x && x <= CHIP.x + CHIP.w && y >= CHIP.y && y <= CHIP.y + CHIP.h) found = 'chip'
    if (found !== hoverRef.current) { hoverRef.current = found; setHover(found) }
  }
  const onLeave = () => { hoverRef.current = null; setHover(null) }

  const active = nets.find((n) => n.id === hover)
  const caption = hover === 'chip'
    ? 'Microcontroller: runs the firmware and talks to every peripheral on the board.'
    : active ? active.detail : 'Hover a component to light up its bus.'

  return (
    <div>
      <canvas
        ref={canvasRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-label="Illustration of a microcontroller circuit board with sensors and buses; hover a component to highlight its connection"
        style={{ width: '100%', display: 'block', cursor: 'crosshair' }}
      />
      <p style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: hover ? 'var(--accent)' : 'var(--muted)', marginTop: '0.6rem', minHeight: '1.2rem' }}>
        {caption}
      </p>
    </div>
  )
}
