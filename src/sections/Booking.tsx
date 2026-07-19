import { motion } from 'framer-motion'

const CAL_URL = 'https://www.cal.eu/stagevoicestudio'

export default function Booking() {
  return (
    <section id="booking" className="section" style={{ textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="eyebrow">Scheduling</div>
        <h2 className="section-title">Book a Session</h2>
        <p className="section-sub" style={{ margin: '0 0 60px' }}>
          Choose a time that works for you — payments handled at checkout
        </p>
      </motion.div>

      <motion.div
        style={{
          maxWidth: '640px',
          margin: '0 auto',
          background: 'var(--card)',
          borderRadius: '24px',
          padding: '72px 48px',
          boxShadow: 'var(--shadow-feature)',
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <div
          className="star"
          style={{
            width: '76px',
            height: '76px',
            background: 'var(--icon-bg)',
            margin: '0 auto 30px',
          }}
        />

        <h3
          style={{
            fontFamily: 'var(--serif)',
            fontWeight: 700,
            fontSize: '38px',
            margin: '0 0 18px',
            color: 'var(--ink-heading)',
          }}
        >
          Ready to Book?
        </h3>

        <p
          style={{
            fontWeight: 300,
            fontSize: '16px',
            lineHeight: 1.8,
            color: 'var(--ink-muted)',
            maxWidth: '440px',
            margin: '0 auto 40px',
          }}
        >
          Select your session type, pick a date and time, and complete payment — all in one place.
        </p>

        <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn-dark">
          Open Booking Calendar →
        </a>
      </motion.div>
    </section>
  )
}
