import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Booking', href: '#booking' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      className="fixed top-0 w-full backdrop-blur-md z-50 border-b border-[#999]"
      style={{ backgroundColor: 'rgba(192, 192, 192, 0.98)' }}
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
            <span className="font-display text-2xl text-gradient">StageVoice</span>
            <span className="text-xs text-[#1a3a4f] tracking-widest">STUDIO</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-[#c0c0c0]/80 hover:text-[#c0c0c0] text-sm uppercase tracking-widest"
                whileHover={{ scale: 1.1, color: '#c0c0c0' }}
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
            className="md:hidden text-[#c0c0c0]"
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
            className="md:hidden border-t border-[#c0c0c0]/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block px-4 py-2 text-[#c0c0c0]/80 hover:text-[#c0c0c0] text-sm uppercase"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button className="btn-primary w-full mt-4">Book Session</button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
