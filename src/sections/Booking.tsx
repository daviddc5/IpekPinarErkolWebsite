import { motion } from 'framer-motion'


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
          style={{
            borderRadius: '1rem',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            border: '1px solid rgba(0,0,0,0.1)',
            position: 'relative',
          }}
        >
          <iframe
            src="https://cal.com/david-diaz-clifton-xgqiuf"
            title="Book a session"
            style={{
              display: 'block',
              width: '100%',
              height: '900px',
              border: 'none',
              maxWidth: '100%',
              overflow: 'hidden',
            }}
          />
        </motion.div>

        <motion.p
          className="text-center mt-6 text-sm"
          style={{ color: '#888' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false }}
        >
          Payments are processed securely via Stripe at checkout
        </motion.p>
      </div>
    </section>
  )
}
