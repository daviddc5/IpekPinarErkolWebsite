import { motion } from 'framer-motion'

export default function Booking() {
  return (
    <section id="booking" className="section" style={{ background: 'linear-gradient(to bottom, #d9d9d9, #c0c0c0)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl text-[#c0c0c0] mb-4">Book a Session</h2>
          <div className="h-1 w-16 bg-gradient-metallic mx-auto mb-6" />
          <p className="text-lg text-[#c0c0c0]/70">Flexible scheduling with integrated booking system</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Booking Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, margin: '-100px' }}
          >
            <div>
              <h3 className="font-display text-3xl text-[#c0c0c0] mb-6">How It Works</h3>
              <ul className="space-y-4">
                {[
                  'Select your preferred service and instructor',
                  'Choose date and time from available slots',
                  'Complete your profile and preferences',
                  'Secure payment via Stripe',
                  'Receive session confirmation & details',
                ].map((step, index) => (
                  <motion.li
                    key={step}
                    className="flex gap-4 items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: false }}
                  >
                    <span className="w-8 h-8 rounded-full bg-gradient-metallic text-black font-bold flex items-center justify-center text-sm flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-[#c0c0c0]/80 pt-1">{step}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: '⏰', title: 'Flexible', desc: 'Evening & weekend slots' },
                { icon: '🔒', title: 'Secure', desc: 'Stripe payments' },
                { icon: '🎯', title: 'Personalized', desc: 'Tailored sessions' },
              ].map((feature) => (
                <motion.div
                  key={feature.title}
                  className="bg-[#c0c0c0]/5 border border-[#c0c0c0]/20 p-4 rounded-lg text-center"
                  whileHover={{ y: -5, borderColor: '#c0c0c0' }}
                >
                  <div className="text-2xl mb-2">{feature.icon}</div>
                  <p className="text-sm font-semibold text-[#c0c0c0] mb-1">{feature.title}</p>
                  <p className="text-xs text-[#c0c0c0]/60">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Calendar Placeholder */}
          <motion.div
            className="bg-gradient-to-br from-[#c0c0c0]/10 to-[#1a3a4f]/10 border border-[#c0c0c0]/20 rounded-xl p-8 backdrop-blur flex flex-col items-center justify-center min-h-96"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, margin: '-100px' }}
          >
            <div className="text-center">
              <div className="text-5xl mb-4">📅</div>
              <h4 className="font-display text-2xl text-[#c0c0c0] mb-2">Cal.com Integration</h4>
              <p className="text-[#c0c0c0]/60 mb-6">
                Interactive booking calendar will be embedded here. Select dates, times, and complete your booking securely.
              </p>
              <motion.button
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Open Booking Calendar
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
