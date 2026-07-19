import { motion } from 'framer-motion'

const EMAIL = 'stagevoicestudio@outlook.com'
const INSTAGRAM_URL = 'https://www.instagram.com/stagevoicestudio'

const columnLabelStyle = {
  letterSpacing: '0.28em',
  fontSize: '12px',
  textTransform: 'uppercase',
  color: 'var(--footer-label)',
  marginBottom: '20px',
} as const

const columnListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  fontWeight: 300,
  fontSize: '15px',
} as const

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      style={{
        background: 'var(--footer-bg)',
        color: 'var(--footer-text)',
        padding: '90px 24px 50px',
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="grid-footer">
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
            <div
              className="star"
              style={{
                width: '58px',
                height: '58px',
                background: '#fff',
                transform: 'rotate(-8deg)',
                flexShrink: 0,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: 'var(--serif)',
                  fontWeight: 700,
                  fontSize: '26px',
                  color: '#fff',
                  lineHeight: 1,
                }}
              >
                StageVoice
              </div>
              <div
                style={{
                  fontFamily: 'var(--sans)',
                  letterSpacing: '0.3em',
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  color: 'var(--footer-muted)',
                }}
              >
                Studio
              </div>
            </div>
          </div>
          <p
            style={{
              fontWeight: 300,
              fontSize: '14px',
              lineHeight: 1.8,
              color: 'var(--footer-muted)',
              margin: 0,
            }}
          >
            Vocal technique, acting and conservatoire audition preparation in London.
          </p>
        </div>

        {/* Services */}
        <div>
          <div style={columnLabelStyle}>Services</div>
          <div style={columnListStyle}>
            <a href="#services" className="footer-link">
              Singing Lessons
            </a>
            <a href="#services" className="footer-link">
              Acting Coaching
            </a>
            <a href="#services" className="footer-link">
              Acting Headshots
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <div style={columnLabelStyle}>Contact</div>
          <div style={columnListStyle}>
            <a href={`mailto:${EMAIL}`} className="footer-link">
              {EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              @stagevoicestudio
            </a>
            <div>London, UK</div>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: '1140px',
          margin: '60px auto 0',
          paddingTop: '28px',
          borderTop: '1px solid var(--footer-rule)',
          textAlign: 'center',
          fontSize: '12px',
          letterSpacing: '0.08em',
          color: 'oklch(0.72 0.03 250)',
        }}
      >
        © {year} StageVoice Studio · All rights reserved · Website by David Diaz Clifton
      </div>
    </motion.footer>
  )
}
