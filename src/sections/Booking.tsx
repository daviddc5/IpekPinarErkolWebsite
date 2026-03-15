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

        {/* Desktop: inline embed */}
        <motion.div
          className="desktop-only"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, margin: '-100px' }}
          style={{
            borderRadius: '1rem',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            border: '1px solid rgba(0,0,0,0.1)',
          }}
        >
          <iframe
            src={CAL_URL}
            title="Book a session"
            style={{
              display: 'block',
              width: '100%',
              height: '900px',
              border: 'none',
              overflow: 'hidden',
            }}
          />
        </motion.div>

        {/* Mobile: button to open Cal.com */}
        <motion.div
          className="mobile-only text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #b0b0b0, #a0a0a0)',
            borderRadius: '1rem',
            padding: '3rem 2rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.3)',
            textAlign: 'center',
          }}>
            <div style={{ height: '3px', background: 'linear-gradient(90deg, #1a3a4f, #3d2817, #c0c0c0)', borderRadius: '2px', marginBottom: '2rem' }} />
            <h3 className="font-display" style={{ fontSize: '2rem', color: '#1a1a1a', marginBottom: '0.75rem' }}>Ready to Book?</h3>
            <p style={{ color: '#444', marginBottom: '2rem', fontSize: '1rem' }}>Choose your session, date and time.</p>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-block' }}
            >
              Open Booking Calendar →
            </a>
            <p style={{ color: '#777', fontSize: '0.75rem', marginTop: '1.25rem', letterSpacing: '0.05em' }}>🔒 SECURE PAYMENT VIA STRIPE</p>
          </div>
        </motion.div>

        <motion.p
          className="text-center mt-6 text-sm"
          style={{ color: '#888' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false }}
        >
          Payments processed securely via Stripe
        </motion.p>
      </div>
    </section>
  )
}
