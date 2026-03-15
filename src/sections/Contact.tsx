import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ background: 'linear-gradient(to bottom, #c0c0c0, #d9d9d9, #c0c0c0)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4" style={{ color: '#1a1a1a' }}>Get in Touch</h2>
          <div className="h-1 w-16 mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #1a3a4f, #3d2817, #c0c0c0)' }} />
          <p className="text-lg" style={{ color: '#555' }}>For lesson enquiries and availability, reach out below</p>
        </motion.div>

        <motion.div
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <motion.a
            href="mailto:stagevoicestudio@outlook.com"
            className="btn-primary"
            style={{ width: '280px', textAlign: 'center', fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            📧 stagevoicestudio@outlook.com
          </motion.a>

          <motion.a
            href="https://instagram.com/stagevoicestudio"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ width: '280px', textAlign: 'center', fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            📩 DM us on Instagram
          </motion.a>

          <p style={{ color: '#777', fontSize: '0.9rem', marginTop: '0.5rem' }}>📍 London, UK</p>
        </motion.div>
      </div>
    </section>
  )
}
