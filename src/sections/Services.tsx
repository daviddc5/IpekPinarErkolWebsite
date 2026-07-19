import { motion } from 'framer-motion'

const CAL_URL = 'https://www.cal.eu/stagevoicestudio'

export default function Services() {
  const services = [
    {
      title: 'Singing Lessons',
      description:
        'Professional vocal coaching for all levels and genres, with a focus on technique and artistry.',
      price: '£15/hr',
      features: ['Vocal Technique', 'Repertoire Building', 'Breath & Support', 'Performance Coaching'],
    },
    {
      title: 'Acting Coaching',
      description:
        'Develop your craft through scene work, character building and acting through song.',
      price: '£15/hr',
      features: ['Acting Through Song', 'Scene Study', 'Monologue Work', 'Character Development'],
    },
    {
      title: 'Acting Headshots',
      description:
        'Professional headshots tailored for actors and performers, shot and edited to industry standard.',
      price: '£40/hr',
      features: ['Professional Lighting', 'Multiple Looks', 'Digital Retouching', 'Fast Turnaround'],
    },
  ]

  return (
    <section id="services" className="section">
      <div className="container" style={{ padding: 0 }}>
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="eyebrow">What We Offer</div>
          <h2 className="section-title">Our Services</h2>
          <p className="section-sub">Professional performing arts training tailored to your goals</p>
        </motion.div>

        <div className="grid-services">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card"
              style={{ padding: '48px 38px 40px' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              whileHover={{ y: -8 }}
            >
              <div
                className="star"
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'var(--icon-bg)',
                  marginBottom: '26px',
                }}
              />

              <h3 className="card-title">{service.title}</h3>
              <p className="card-body" style={{ margin: '0 0 26px' }}>
                {service.description}
              </p>

              <div style={{ height: '1px', background: 'var(--rule)', marginBottom: '26px' }} />

              <ul
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  fontWeight: 300,
                  fontSize: '15px',
                  color: 'oklch(0.48 0.045 250)',
                  marginBottom: '34px',
                  listStyle: 'none',
                }}
              >
                {service.features.map((feature) => (
                  <li key={feature} style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                    <span style={{ color: 'var(--tick)' }}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  marginTop: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--serif)',
                    fontWeight: 600,
                    fontSize: '26px',
                    color: 'var(--ink-accent)',
                  }}
                >
                  {service.price}
                </div>
                <a
                  href={CAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  aria-label={`Book ${service.title}`}
                >
                  Book →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
