import { motion } from 'framer-motion'

// Replace with your Instagram username
const INSTAGRAM_USERNAME = 'stagevoice.studio'

export default function Gallery() {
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
          <div className="h-1 w-16 mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #1a3a4f, #3d2817, #c0c0c0)' }} />
          <p className="text-lg" style={{ color: '#555' }}>See our latest sessions, performances and behind the scenes</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, margin: '-100px' }}
          style={{ textAlign: 'center' }}
        >
          {/* Instagram embed placeholder — replace with your actual Instagram embed or widget */}
          <div style={{
            background: 'linear-gradient(135deg, #b0b0b0, #a0a0a0)',
            borderRadius: '1rem',
            padding: '3rem 2rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            border: '1px solid rgba(255,255,255,0.3)',
          }}>
            <div style={{ height: '3px', background: 'linear-gradient(90deg, #1a3a4f, #3d2817, #c0c0c0)', borderRadius: '2px', marginBottom: '2rem' }} />
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
            <h3 className="font-display" style={{ fontSize: '1.75rem', color: '#1a1a1a', marginBottom: '0.5rem' }}>
              @{INSTAGRAM_USERNAME}
            </h3>
            <p style={{ color: '#444', marginBottom: '2rem' }}>Follow us on Instagram for the latest updates</p>
            <a
              href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-block' }}
            >
              View on Instagram →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
