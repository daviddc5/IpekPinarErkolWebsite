import { motion } from 'framer-motion'

export default function Gallery() {
  const items = [
    { id: 1, title: 'Headshot Session', type: 'photo', emoji: '📸' },
    { id: 2, title: 'Studio Performance', type: 'video', emoji: '🎬' },
    { id: 3, title: 'Acting Workshop', type: 'photo', emoji: '📸' },
    { id: 4, title: 'Vocal Training', type: 'photo', emoji: '📸' },
    { id: 5, title: 'Showcase Performance', type: 'video', emoji: '🎬' },
    { id: 6, title: 'Professional Headshot', type: 'photo', emoji: '📸' },
  ]

  return (
    <section id="gallery" className="section" style={{ background: 'linear-gradient(to bottom, #c0c0c0, rgba(26, 58, 79, 0.08), #c0c0c0)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl text-[#c0c0c0] mb-4">Gallery</h2>
          <div className="h-1 w-16 bg-gradient-metallic mx-auto mb-6" />
          <p className="text-lg text-[#c0c0c0]/70">Showcasing our clients' talent and growth</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: false, margin: '-100px' }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-[#c0c0c0]/10 to-[#3d2817]/10 border border-[#c0c0c0]/20 group cursor-pointer">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    className="text-5xl mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {item.emoji}
                  </motion.div>
                  <p className="text-[#c0c0c0] font-semibold text-center px-4">{item.title}</p>
                </div>
                <div className="absolute top-4 right-4 text-xs text-[#c0c0c0]/60 uppercase">
                  {item.type}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <button className="btn-secondary">View Full Portfolio</button>
        </motion.div>
      </div>
    </section>
  )
}
