import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Booking', href: '#booking' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      className="fixed top-0 w-full z-50"
      style={{
        backgroundColor: scrolled ? 'rgba(192, 192, 192, 0.98)' : 'rgba(0,0,0,0.15)',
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
          <motion.div
            className="flex flex-col cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-display text-2xl" style={{ color: scrolled ? '#1a1a1a' : '#fff' }}>StageVoice</span>
            <span className="text-xs tracking-widest" style={{ color: scrolled ? '#1a3a4f' : 'rgba(255,255,255,0.7)' }}>STUDIO</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm uppercase tracking-widest"
                style={{ color: scrolled ? 'rgba(26,26,26,0.8)' : 'rgba(26,26,26,0.7)' }}
                whileHover={{ scale: 1.1 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <motion.a
            href="#booking"
            className="btn-primary hidden sm:block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Session
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden"
            style={{ color: '#1a1a1a' }}
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="md:hidden border-t border-[#c0c0c0]/20"
            style={{ backgroundColor: 'rgba(192,192,192,0.98)', backdropFilter: 'blur(12px)' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block px-4 py-2 text-sm uppercase"
                  style={{ color: '#1a1a1a' }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#booking" className="btn-primary w-full mt-4 text-center block">Book Session</a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
