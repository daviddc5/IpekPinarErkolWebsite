import { motion } from 'framer-motion'

export default function About() {
  const team = [
    {
      name: 'Ipek Pinar Erkol',
      role: 'Performer & Vocal Coach',
      bio: 'London-based performer currently completing her BA in Musical Theatre at Goldsmiths University of London, where she has performed in productions including Avenue Q as Lucy. Ipek has undertaken opera training at Istanbul State Conservatory and completed Intensive Dance Training with Runway House. Her performance experience includes cabaret productions, a featured singing appearance at Istanbul Youth Biennale, and screen work as a supporting artist in the film A Year In London.',
      photo: '/ipek.jpg',
      photoPosition: 'center 20%',
    },
    {
      name: 'Parnian Tassaodi',
      role: 'Performer & Singing Teacher',
      bio: 'London-based performer and singing teacher finishing her BA in Musical Theatre at Goldsmiths University of London. She has performed in chamber choirs, solo concerts, cabaret shows and university productions including Fame and Avenue Q. Alongside performing, Parnian is passionate about teaching and has experience working with students of all ages and levels, building confidence and technique. She also mentors students aspiring to attend drama schools.',
      photo: '/parnian.jpg',
      photoPosition: 'center 30%',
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
          <h2 className="font-display text-5xl md:text-6xl mb-4" style={{ color: '#1a1a1a' }}>Meet the Team</h2>
          <div className="h-1 w-16 mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #888, #1a1a1a, #c0c0c0)' }} />
          <p className="text-lg" style={{ color: '#3a3a3a' }}>Two dedicated artists committed to nurturing the next generation of performers</p>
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
              <div style={{
                background: 'linear-gradient(135deg, #b8b8b8, #a8a8a8)',
                padding: '2.5rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.4)',
                height: '100%',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              }}>
                <img
                  src={member.photo}
                  alt={member.name}
                  className="team-photo"
                  style={{ objectPosition: member.photoPosition }}
                  loading="lazy"
                  width="180"
                  height="180"
                />
                <h3 className="font-display text-3xl mb-2" style={{ color: '#1a1a1a' }}>{member.name}</h3>
                <p className="font-semibold mb-4" style={{ color: '#1a3a4f' }}>{member.role}</p>
                <p style={{ color: '#333', lineHeight: '1.7' }}>{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Studio description */}
        <motion.div
          className="text-center"
          style={{ marginTop: '4rem', maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <p style={{ color: '#444', fontSize: '1.05rem', lineHeight: '1.8' }}>
            StageVoice Studio offers professional training tailored to all levels in vocal technique, acting performance and conservatoire audition preparation. Our lessons focus on building strong vocal foundations, artistic interpretation and confident stage presence.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
