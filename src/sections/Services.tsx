import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const services = [
    {
      title: 'Singing Lessons',
      description: 'Professional vocal coaching for all levels and genres, with a focus on technique and artistry.',
      price: '£30/hr',
      emoji: '🎤',
      features: ['Vocal Technique', 'Repertoire Building', 'Breath & Support', 'Performance Coaching'],
    },
    {
      title: 'Acting Coaching',
      description: 'Develop your craft through scene work, character building and acting through song.',
      price: '£30/hr',
      emoji: '🎭',
      features: ['Acting Through Song', 'Scene Study', 'Monologue Work', 'Character Development'],
    },
    {
      title: 'Acting Headshots',
      description: 'Professional headshots tailored for actors and performers, shot and edited to industry standard.',
      price: '£40/hr',
      emoji: '📸',
      features: ['Professional Lighting', 'Multiple Looks', 'Digital Retouching', 'Fast Turnaround'],
    },
  ]

  return (
    <section id="services" className="section" style={{ background: 'linear-gradient(to bottom, #d9d9d9, #c0c0c0, #d9d9d9)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl mb-4" style={{ color: '#1a1a1a' }}>Our Services</h2>
          <div className="h-1 w-16 mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #1a3a4f, #3d2817, #c0c0c0)' }} />
          <p className="text-lg" style={{ color: '#555' }}>Professional performing arts training tailored to your goals</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: false, margin: '-100px' }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{ y: -10 }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #b8b8b8, #a8a8a8)',
                padding: '2rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.4)',
                height: '100%',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              }} className="group">
                <div className="text-6xl mb-6">{service.emoji}</div>
                <h3 className="font-display text-2xl mb-3" style={{ color: '#1a1a1a' }}>{service.title}</h3>
                <p className="mb-6" style={{ color: '#444' }}>{service.description}</p>

                {hoveredIndex === index && (
                  <motion.ul
                    style={{ marginBottom: '1.5rem' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {service.features.map((feature) => (
                      <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#333', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#1a3a4f', fontWeight: 700 }}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </motion.ul>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ color: '#1a3a4f', fontWeight: 700, fontSize: '1.125rem' }}>{service.price}</span>
                  <motion.a
                    href="#booking"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', border: '1px solid #1a1a1a', color: '#1a1a1a', borderRadius: '0.5rem' }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,0,0,0.05)' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book →
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
