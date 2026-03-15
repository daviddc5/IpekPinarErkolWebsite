import { motion } from 'framer-motion'

export default function About() {
  const team = [
    {
      name: 'Alex Morgan',
      role: 'Vocal Coach',
      bio: '15+ years of professional vocal training. Former West End performer with expertise in classical, contemporary, and musical theatre vocals.',
      emoji: '🎤',
    },
    {
      name: 'Jordan Blake',
      role: 'Acting Coach & Photographer',
      bio: 'Award-winning director and headshot photographer. Specializes in actor development and professional headshot photography.',
      emoji: '📸',
    },
  ]

  return (
    <section id="about" className="section" style={{ background: 'linear-gradient(to bottom, #c0c0c0, #d9d9d9, #c0c0c0)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl text-[#c0c0c0] mb-4">About Us</h2>
          <div className="h-1 w-16 bg-gradient-metallic mx-auto mb-6" />
          <p className="text-lg text-[#c0c0c0]/70">Two dedicated artists committed to nurturing the next generation</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: false, margin: '-100px' }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-gradient-to-br from-[#c0c0c0]/10 to-[#3d2817]/10 p-8 rounded-xl border border-[#c0c0c0]/20 h-full backdrop-blur hover:border-[#c0c0c0]/50 transition glow-hover">
                <div className="text-5xl mb-6">{member.emoji}</div>
                <h3 className="font-display text-3xl text-[#c0c0c0] mb-2">{member.name}</h3>
                <p className="text-[#1a3a4f] font-semibold mb-4">{member.role}</p>
                <p className="text-[#c0c0c0]/70">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
