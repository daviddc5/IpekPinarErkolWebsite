import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Team', href: '#about', id: 'about' },
  { label: 'Booking', href: '#booking', id: 'booking' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['hero', ...navLinks.map((l) => l.id)]
    const observers: IntersectionObserver[] = []

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.4 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const linkColor = (id: string) => {
    if (activeSection === id) return scrolled ? 'var(--ink-accent)' : '#fff'
    return scrolled ? 'var(--ink-muted)' : 'oklch(1 0 0 / 0.7)'
  }

  const barColor = scrolled ? 'var(--ink-heading)' : '#fff'

  return (
    <motion.nav
      className="nav"
      style={{
        backgroundColor: scrolled ? 'oklch(0.97 0.005 250 / 0.95)' : 'oklch(0.28 0.05 255 / 0.25)',
        borderBottom: `1px solid ${scrolled ? 'var(--rule)' : 'oklch(1 0 0 / 0.12)'}`,
      }}
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="nav-inner">
        {/* Logo */}
        <a
          href="#hero"
          style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
          aria-label="StageVoice Studio — back to top"
        >
          <div
            className="star"
            style={{
              width: '34px',
              height: '34px',
              background: barColor,
              transform: 'rotate(-8deg)',
              flexShrink: 0,
              transition: 'background-color 0.4s ease',
            }}
          />
          <span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--serif)',
                fontWeight: 700,
                fontSize: '21px',
                lineHeight: 1,
                color: scrolled ? 'var(--ink-heading)' : '#fff',
              }}
            >
              StageVoice
            </span>
            <span
              style={{
                display: 'block',
                letterSpacing: '0.3em',
                fontSize: '9px',
                textTransform: 'uppercase',
                color: scrolled ? 'var(--ink-eyebrow)' : 'oklch(1 0 0 / 0.7)',
              }}
            >
              Studio
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="nav-link"
              style={{ color: linkColor(link.id) }}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="nav-active"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '14px',
                    right: '14px',
                    height: '1px',
                    background: scrolled ? 'var(--ink-accent)' : '#fff',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#booking"
          className="nav-cta"
          style={{ color: scrolled ? 'var(--ink-accent)' : '#fff' }}
        >
          Book Session
        </a>

        {/* Mobile burger */}
        <button
          className="nav-burger"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <motion.span
            style={{ display: 'block', height: '1.5px', width: '22px', background: barColor }}
            animate={isOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            style={{ display: 'block', height: '1.5px', width: '22px', background: barColor }}
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            style={{ display: 'block', height: '1.5px', width: '22px', background: barColor }}
            animate={isOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="nav-panel-inner">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="nav-panel-link"
                  onClick={() => setIsOpen(false)}
                  style={{
                    color:
                      activeSection === link.id ? 'var(--ink-accent)' : 'var(--ink-muted)',
                    background:
                      activeSection === link.id ? 'oklch(0.92 0.012 250 / 0.6)' : 'transparent',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
