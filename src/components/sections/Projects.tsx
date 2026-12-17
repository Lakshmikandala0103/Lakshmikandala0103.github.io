import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeader from '../../ui/SectionHeader'
import { projects } from '../../data/projects'

export default function Projects() {
  const [open, setOpen] = useState<string | null>(projects[0]?.id ?? null)

  return (
    <section id="projects" style={{ padding: '100px 5vw', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader
          label="03 · PROJECT MODULES"
          title="Projects"
          subtitle="From edge hardware to conversational AI. Open a project for the details and links."
        />

        <div style={{ borderTop: '1px solid var(--border)' }}>
          {projects.map((p, i) => {
            const isOpen = open === p.id
            const links: { label: string; url: string }[] = []
            if (p.github) links.push({ label: 'GitHub', url: p.github })
            if (p.link) links.push({ label: p.link.label, url: p.link.url })
            return (
              <div key={p.id} className="proj-row">
                <button
                  className="proj-head"
                  aria-expanded={isOpen}
                  aria-controls={`proj-${p.id}`}
                  onClick={() => setOpen(isOpen ? null : p.id)}
                >
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--muted)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="proj-title">{p.title}</span>
                    <span style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--accent)' }}>{p.category}</span>
                  </span>
                  <span className="proj-chip">{p.status === 'in-progress' ? 'in progress' : 'complete'}</span>
                  <span className="proj-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`proj-${p.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0.4rem 0.25rem 1.8rem 3.2rem', display: 'grid', gap: '1rem', maxWidth: '52rem' }}>
                        <p style={{ color: 'var(--text)' }}>{p.description}</p>
                        <p style={{ fontSize: '0.92rem', color: 'var(--muted)' }}>
                          <b style={{ color: 'var(--text)', fontWeight: 500 }}>Challenge. </b>{p.challenge}
                        </p>
                        <p style={{ fontSize: '0.92rem', color: 'var(--muted)' }}>
                          <b style={{ color: 'var(--text)', fontWeight: 500 }}>Outcome. </b>{p.outcome}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {p.tech.map((t) => (
                            <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', padding: '3px 10px', borderRadius: '4px', background: 'rgba(0,180,216,0.08)', border: '1px solid var(--border)', color: 'var(--text)' }}>{t}</span>
                          ))}
                        </div>
                        {links.length > 0 && (
                          <div style={{ display: 'flex', gap: '1.4rem', flexWrap: 'wrap' }}>
                            {links.map((l) => (
                              <a key={l.label} className="proj-link" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
