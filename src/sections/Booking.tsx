import { motion } from 'framer-motion'

const CAL_URL = 'https://cal.com/david-diaz-clifton-xgqiuf'

export default function Booking() {
  return (
    <section id="booking" className="section" style={{ background: 'linear-gradient(to bottom, #d9d9d9, #c0c0c0)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4" style={{ color: '#1a1a1a' }}>Book a Session</h2>
          <div className="h-1 w-16 mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #1a3a4f, #3d2817, #c0c0c0)' }} />
          <p className="text-lg" style={{ color: '#555' }}>Choose a time that works for you — payments handled at checkout</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, margin: '-100px' }}
          style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #b8b8b8, #a8a8a8)',
            borderRadius: '1rem',
            padding: '3.5rem 2.5rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            border: '1px solid rgba(255,255,255,0.4)',
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1.25rem' }}>🗓️</div>
            <h3 className="font-display" style={{ fontSize: '2rem', color: '#1a1a1a', marginBottom: '0.75rem' }}>Ready to Book?</h3>
            <p style={{ color: '#444', marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.6' }}>
              Select your session type, pick a date and time, and complete payment — all in one place.
            </p>
            <motion.a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-block', fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Open Booking Calendar →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
