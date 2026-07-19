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
      photoPosition: 'center center',
    },
  ]

  return (
    <section id="about" className="section section-tint">
      <motion.div
        className="section-head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="eyebrow">The Studio</div>
        <h2 className="section-title">Meet the Team</h2>
        <p className="section-sub">
          Two dedicated artists committed to nurturing the next generation of performers
        </p>
      </motion.div>

      <div className="grid-team">
        {team.map((member, index) => (
          <motion.div
            key={member.name}
            className="card"
            style={{ padding: '56px 44px', boxShadow: 'var(--shadow-card-lg)' }}
            initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="team-photo-frame">
              <img
                src={member.photo}
                alt={member.name}
                className="team-photo"
                style={{ objectPosition: member.photoPosition }}
                loading="lazy"
                width="170"
                height="170"
              />
            </div>

            <h3
              style={{
                fontFamily: 'var(--serif)',
                fontWeight: 700,
                fontSize: '32px',
                margin: '0 0 8px',
                color: 'var(--ink-heading)',
              }}
            >
              {member.name}
            </h3>

            <div
              style={{
                fontFamily: 'var(--accent)',
                fontSize: '19px',
                color: 'oklch(0.5 0.07 250)',
                marginBottom: '22px',
              }}
            >
              {member.role}
            </div>

            <p
              style={{
                fontWeight: 300,
                fontSize: '15px',
                lineHeight: 1.9,
                color: 'var(--ink-soft)',
                margin: 0,
              }}
            >
              {member.bio}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
