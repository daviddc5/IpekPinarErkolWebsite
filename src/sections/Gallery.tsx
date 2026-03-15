import { motion } from 'framer-motion'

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
        >
          <div data-behold-id="MJRgYTbxeUvUCYptBg1d"></div>
        </motion.div>
      </div>
    </section>
  )
}
