import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      className="border-t"
      style={{ backgroundColor: '#a9a9a9', borderColor: 'rgba(0,0,0,0.1)', paddingTop: '3rem', paddingBottom: '3rem' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Logo — matches Navbar */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <div className="font-display" style={{ fontSize: '1.5rem', background: 'linear-gradient(135deg, #1a1a1a 0%, #1a3a4f 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>StageVoice</div>
              <div style={{ fontSize: '0.7rem', color: '#1a3a4f', letterSpacing: '0.2em' }}>STUDIO</div>
            </div>
            <p style={{ color: '#444', fontSize: '0.875rem' }}>Vocal technique, acting and conservatoire audition preparation in London.</p>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: 600, color: '#1a1a1a', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>Services</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: '#444' }}>
              <li><a href="#services" style={{ color: '#444' }}>Singing Lessons</a></li>
              <li><a href="#services" style={{ color: '#444' }}>Acting Coaching</a></li>
              <li><a href="#services" style={{ color: '#444' }}>Acting Headshots</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 600, color: '#1a1a1a', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: '#444' }}>
              <li>stagevoicestudio@outlook.com</li>
              <li>@stagevoicestudio</li>
              <li>London, UK</li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '2rem', textAlign: 'center', color: '#666', fontSize: '0.875rem' }}>
          <p>&copy; {year} StageVoice Studio. All rights reserved. Website by David Diaz Clifton.</p>
        </div>
      </div>
    </motion.footer>
  )
}
