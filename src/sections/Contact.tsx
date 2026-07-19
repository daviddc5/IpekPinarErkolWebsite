import { motion } from 'framer-motion'

const EMAIL = 'stagevoicestudio@outlook.com'
const INSTAGRAM_URL = 'https://www.instagram.com/stagevoicestudio'

const pillStyle = {
  display: 'block',
  background: 'var(--card)',
  borderRadius: '16px',
  boxShadow: 'var(--shadow-card-lg)',
  padding: '22px 56px',
  fontSize: '16px',
  fontWeight: 400,
  width: '100%',
  maxWidth: '360px',
} as const

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ paddingBottom: '110px', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="eyebrow">Contact</div>
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-sub" style={{ margin: '0 0 56px' }}>
          For lesson enquiries and availability, reach out below
        </p>
      </motion.div>

      <motion.div
        style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.a
          href={`mailto:${EMAIL}`}
          style={pillStyle}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
        >
          {EMAIL}
        </motion.a>

        <motion.a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={pillStyle}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
        >
          DM us on Instagram
        </motion.a>

        <div
          style={{
            marginTop: '16px',
            fontWeight: 300,
            fontSize: '15px',
            color: 'oklch(0.55 0.04 250)',
          }}
        >
          London, UK
        </div>
      </motion.div>
    </section>
  )
}
