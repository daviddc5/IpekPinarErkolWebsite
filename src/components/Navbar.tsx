import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Booking', href: '#booking', id: 'booking' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'gallery', 'booking', 'contact']
    const observers: IntersectionObserver[] = []

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { threshold: 0.4 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const linkColor = (id: string) => {
    if (activeSection === id) return scrolled ? '#1a1a1a' : '#fff'
    return scrolled ? 'rgba(26,26,26,0.55)' : 'rgba(255,255,255,0.6)'
  }

  return (
    <motion.nav
      className="fixed top-0 w-full z-50 hidden md:block"
      style={{
        backgroundColor: scrolled ? 'rgba(192,192,192,0.98)' : 'rgba(0,0,0,0.15)',
        backdropFilter: 'blur(8px)',
        borderBottom: scrolled ? '1px solid rgba(153,153,153,0.4)' : '1px solid rgba(255,255,255,0.1)',
        transition: 'background-color 0.4s ease',
      }}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <motion.a href="#hero" className="flex flex-col cursor-pointer" whileHover={{ scale: 1.05 }}>
            <span className="font-display text-2xl" style={{ color: scrolled ? '#1a1a1a' : '#fff' }}>StageVoice</span>
            <span className="text-xs tracking-widest" style={{ color: scrolled ? '#1a3a4f' : 'rgba(255,255,255,0.7)' }}>STUDIO</span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.id}
                href={link.href}
                className="px-4 py-2 text-sm uppercase tracking-widest relative"
                style={{ color: linkColor(link.id), transition: 'color 0.2s ease' }}
                whileHover={{ scale: 1.05 }}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="active-pill"
                    style={{
                      position: 'absolute',
                      bottom: 2,
                      left: '0.75rem',
                      right: '0.75rem',
                      height: '2px',
                      background: scrolled ? '#1a3a4f' : '#fff',
                      borderRadius: '2px',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* CTA — desktop */}
          <motion.a
            href="#booking"
            className="btn-primary hidden md:block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Session
          </motion.a>

          {/* Burger — mobile only */}
          <motion.button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            <motion.span
              style={{ display: 'block', height: '2px', width: '22px', background: scrolled ? '#1a1a1a' : '#fff', borderRadius: '2px' }}
              animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              style={{ display: 'block', height: '2px', width: '22px', background: scrolled ? '#1a1a1a' : '#fff', borderRadius: '2px' }}
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              style={{ display: 'block', height: '2px', width: '22px', background: scrolled ? '#1a1a1a' : '#fff', borderRadius: '2px' }}
              animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden"
            style={{ backgroundColor: 'rgba(192,192,192,0.98)', backdropFilter: 'blur(12px)', borderTop: '1px solid rgba(153,153,153,0.3)' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: 'block',
                    padding: '0.75rem 1rem',
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    borderRadius: '0.5rem',
                    color: activeSection === link.id ? '#1a1a1a' : 'rgba(26,26,26,0.6)',
                    background: activeSection === link.id ? 'rgba(26,26,26,0.08)' : 'transparent',
                    fontWeight: activeSection === link.id ? 600 : 400,
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                className="btn-primary text-center mt-2"
                onClick={() => setIsOpen(false)}
              >
                Book Session
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
