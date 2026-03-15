import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const services = [
    {
      title: 'Singing Lessons',
      description: 'Professional vocal coaching for all levels and genres.',
      price: '£50/hr',
      emoji: '🎤',
      features: ['Technique Development', 'Repertoire Building', 'Performance Coaching', 'Recording Sessions'],
    },
    {
      title: 'Acting Lessons',
      description: 'Master scene work, character development, and audition preparation.',
      price: '£50/hr',
      emoji: '🎭',
      features: ['Scene Study', 'Monologue Work', 'Audition Prep', 'Character Development'],
    },
    {
      title: 'Headshot Photography',
      description: 'Professional headshots tailored for actors and performers.',
      price: '£150/session',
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
          <h2 className="font-display text-5xl md:text-6xl text-[#c0c0c0] mb-4">Our Services</h2>
          <div className="h-1 w-16 bg-gradient-metallic mx-auto mb-6" />
          <p className="text-lg text-[#c0c0c0]/70">Premium performing arts training and photography</p>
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
              <div className="bg-gradient-to-br from-[#c0c0c0]/10 to-[#1a3a4f]/10 p-8 rounded-xl border border-[#c0c0c0]/20 h-full backdrop-blur hover:border-[#c0c0c0]/50 transition glow-hover group">
                <div className="text-6xl mb-6 group-hover:scale-125 transition">{service.emoji}</div>
                <h3 className="font-display text-2xl text-[#c0c0c0] mb-3">{service.title}</h3>
                <p className="text-[#c0c0c0]/70 mb-6">{service.description}</p>

                {hoveredIndex === index && (
                  <motion.ul
                    className="space-y-2 mb-6 text-sm text-[#c0c0c0]/60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="text-[#1a3a4f]">✓</span>
                        {feature}
                      </li>
                    ))}
                  </motion.ul>
                )}

                <div className="flex justify-between items-end">
                  <span className="text-[#1a3a4f] font-semibold text-lg">{service.price}</span>
                  <motion.a
                    href="#booking"
                    className="px-4 py-2 text-sm border border-[#c0c0c0]/50 text-[#c0c0c0] rounded-lg hover:bg-[#c0c0c0]/10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book →
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stripe Payment Info */}
        <motion.div
          className="mt-16 p-8 bg-[#c0c0c0]/5 border border-[#c0c0c0]/20 rounded-xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <p className="text-[#c0c0c0]/70 mb-4">Secure payments powered by</p>
          <div className="flex justify-center items-center gap-2">
            <span className="font-semibold text-[#c0c0c0]">Stripe</span>
            <span className="text-[#c0c0c0]/50">|</span>
            <span className="text-sm text-[#c0c0c0]/50">100% secure transactions</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
