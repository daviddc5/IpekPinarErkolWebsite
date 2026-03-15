export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#c0c0c0' }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, #d9d9d9, #c0c0c0, #a9a9a9)',
        }}
      />

      {/* Floating orbs – CSS only */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="container mx-auto px-4 z-10 text-center">
        <div className="mb-8 fade-in">
          <div className="inline-block mb-6">
            <div className="spin-slow w-20 h-20 rounded-full border-2 border-[#999] flex items-center justify-center">
              <span className="text-4xl">🎭</span>
            </div>
          </div>
        </div>

        <h1
          className="font-display text-6xl md:text-8xl font-bold text-gradient mb-6 leading-tight fade-in delay-1"
        >
          StageVoice Studio
        </h1>

        <p
          className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto fade-in delay-2"
          style={{ color: '#555' }}
        >
          Vocal technique, acting performance and conservatoire audition preparation — London
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in delay-3">
          <a href="#booking" className="btn-primary">Book a Session</a>
          <button className="btn-secondary">Explore Services</button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bounce">
          <svg
            className="w-6 h-6"
            style={{ color: '#999' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
