import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const BEHOLD_ID = 'MJRgYTbxeUvUCYptBg1d'
const INSTAGRAM_URL = 'https://www.instagram.com/stagevoicestudio'

export default function Gallery() {
  const [embedFailed, setEmbedFailed] = useState(false)
  const embedRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (embedRef.current && embedRef.current.childElementCount === 0) {
        setEmbedFailed(true)
      }
    }, 6000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="gallery" className="section section-tint">
      <motion.div
        className="section-head"
        style={{ marginBottom: '60px' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="eyebrow">Instagram</div>
        <h2 className="section-title">Follow Our Journey</h2>
        <p className="section-sub">See our latest sessions, performances and behind the scenes</p>
      </motion.div>

      <motion.div
        className="instagram-embed"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        {embedFailed ? (
          <div
            style={{
              background: 'var(--card)',
              borderRadius: '18px',
              boxShadow: 'var(--shadow-tile)',
              padding: '56px 32px',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontWeight: 300,
                fontSize: '16px',
                color: 'var(--ink-muted)',
                margin: 0,
              }}
            >
              Follow us on Instagram to see our latest work.
            </p>
          </div>
        ) : (
          <div ref={embedRef} data-behold-id={BEHOLD_ID} />
        )}
      </motion.div>

      <div style={{ textAlign: 'center' }}>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            border: '1px solid var(--hairline)',
            padding: '13px 38px',
            fontSize: '12px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          @stagevoicestudio
        </a>
      </div>
    </section>
  )
}
