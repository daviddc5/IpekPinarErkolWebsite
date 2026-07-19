const CAL_URL = 'https://www.cal.eu/stagevoicestudio'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <img
        src="/hero-theatre.png"
        alt="Theatre auditorium with chandelier and blue stage curtain"
        className="hero-image"
        fetchPriority="high"
      />
      <div className="hero-scrim" />

      <div className="hero-inner">
        {/* Star mark with wordmark inside */}
        <div
          className="star fade-in"
          style={{
            width: '120px',
            height: '120px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 10px 18px oklch(0.2 0.03 255 / 0.35))',
            transform: 'rotate(-8deg)',
            marginBottom: '34px',
          }}
        >
          <div
            style={{
              transform: 'rotate(8deg)',
              textAlign: 'center',
              fontFamily: 'var(--serif)',
              color: 'var(--ink-heading)',
              lineHeight: 1.05,
            }}
          >
            <div style={{ fontSize: '15px', fontWeight: 600 }}>StageVoice</div>
            <div style={{ fontSize: '13px', fontStyle: 'italic' }}>Studio</div>
          </div>
        </div>

        <h1 className="hero-title fade-in delay-1">StageVoice Studio</h1>

        <div
          className="fade-in delay-1"
          style={{
            width: '80px',
            height: '1px',
            background: 'oklch(0.9 0.02 250)',
            margin: '26px 0',
          }}
        />

        <p className="hero-sub fade-in delay-2">
          Vocal technique, acting performance and conservatoire audition preparation — London
        </p>

        <div
          className="fade-in delay-3"
          style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn-light">
            Book a Session
          </a>
          <a href="#services" className="btn-outline-light">
            Explore Services
          </a>
        </div>
      </div>
    </section>
  )
}
