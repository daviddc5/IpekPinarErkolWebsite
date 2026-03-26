import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Gallery() {
  const [embedFailed, setEmbedFailed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      const el = document.querySelector('[data-behold-id]')
      if (el && el.childElementCount === 0) {
        setEmbedFailed(true)
      }
    }, 6000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="gallery" className="section" style={{ background: 'linear-gradient(to bottom, #c0c0c0, #d9d9d9)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4" style={{ color: '#1a1a1a' }}>Follow Our Journey</h2>
          <div className="h-1 w-16 mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #888, #1a1a1a, #c0c0c0)' }} />
          <p className="text-lg" style={{ color: '#3a3a3a' }}>See our latest sessions, performances and behind the scenes</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          {embedFailed ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#3a3a3a' }}>
              <p style={{ marginBottom: '1rem' }}>Follow us on Instagram to see our latest work.</p>
              <a
                href="https://instagram.com/stagevoicestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-block' }}
              >
                @stagevoicestudio →
              </a>
            </div>
          ) : (
            <div data-behold-id="MJRgYTbxeUvUCYptBg1d"></div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
