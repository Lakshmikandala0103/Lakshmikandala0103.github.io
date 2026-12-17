import { motion } from 'framer-motion'
import SensorScope from '../../ui/SensorScope'
import { meta } from '../../data/meta'

const iconProps = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

const contacts = [
  {
    label: 'Email', href: `mailto:${meta.emailSchool}`,
    icon: <svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  },
  {
    label: 'GitHub', href: meta.github,
    icon: <svg {...iconProps}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>,
  },
  {
    label: 'LinkedIn', href: meta.linkedin,
    icon: <svg {...iconProps}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>,
  },
]

const currently = [
  'Senior capstone: Cinderwatch, a solar-powered LoRaWAN wildfire detection node',
  "NASA L'SPACE proposal: Prove-Before-Energize interlock for robotic tool changers",
]

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '110px 5vw 70px', position: 'relative', zIndex: 1 }}>
      <div className="hero-grid" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Computer Engineering · SJSU · Class of 2027
          </p>
          <h1 style={{ fontFamily: 'var(--mono)', fontWeight: 400, fontSize: 'clamp(2.1rem, 4.6vw, 3.4rem)', lineHeight: 1.12, letterSpacing: '-0.02em', marginBottom: '1.4rem' }}>
            Lakshmi S. Kandala
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text)', maxWidth: '30rem', marginBottom: '1.8rem' }}>
            Senior at San Jose State studying Computer Engineering. I build embedded systems that sense, decide and act: firmware, sensors, edge AI and the software around them.
          </p>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2.2rem' }}>
            <a className="resume-btn" href={meta.resumeUrl} target="_blank" rel="noreferrer">Resume ↗</a>
            {contacts.map((c) => (
              <a key={c.label} className="icon-btn" href={c.href} target={c.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={c.label} title={c.label}>
                {c.icon}
              </a>
            ))}
          </div>

          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--muted)', marginBottom: '0.6rem' }}>Currently</p>
          <ul style={{ listStyle: 'none', display: 'grid', gap: '0.45rem', fontSize: '0.9rem' }}>
            {currently.map((t) => (
              <li key={t} style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: 'var(--accent)' }}>▸</span><span>{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <SensorScope />
          <p style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', color: 'var(--muted)', marginTop: '0.7rem' }}>
            A simulation of the Cinderwatch detection logic. Click the plot to inject a smoke event.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
