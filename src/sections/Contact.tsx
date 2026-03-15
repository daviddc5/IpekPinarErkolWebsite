import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="section" style={{ background: 'linear-gradient(to bottom, #c0c0c0, #d9d9d9, #c0c0c0)' }}>
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, margin: '-100px' }}
        >
          <h2 className="font-display text-5xl md:text-6xl text-[#c0c0c0] mb-4">Get in Touch</h2>
          <div className="h-1 w-16 bg-gradient-metallic mx-auto mb-6" />
          <p className="text-lg text-[#c0c0c0]/70">Have questions? We'd love to hear from you</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, margin: '-100px' }}
          >
            <div>
              <label className="block text-[#c0c0c0] text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </div>

            <div>
              <label className="block text-[#c0c0c0] text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label className="block text-[#c0c0c0] text-sm font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your goals..."
                rows={5}
                required
              />
            </div>

            <motion.button
              type="submit"
              className="btn-primary w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={submitted}
            >
              {submitted ? 'Message Sent! ✓' : 'Send Message'}
            </motion.button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, margin: '-100px' }}
          >
            {[
              { icon: '📍', title: 'Location', content: 'London, UK' },
              { icon: '📧', title: 'Email', content: 'hello@stagevoice.studio' },
              { icon: '📱', title: 'Phone', content: '+44 (0)20 1234 5678' },
              { icon: '⏰', title: 'Hours', content: 'Mon-Fri: 10am-8pm\nSat: 10am-6pm' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: false }}
              >
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-[#c0c0c0] mb-1">{item.title}</h4>
                  <p className="text-[#c0c0c0]/60 whitespace-pre-line">{item.content}</p>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              className="pt-8 border-t border-[#c0c0c0]/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: false }}
            >
              <p className="text-[#c0c0c0]/60 text-sm mb-4 uppercase tracking-widest">Follow Us</p>
              <div className="flex gap-4">
                {['Instagram', 'Twitter', 'Facebook', 'LinkedIn'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-lg border border-[#c0c0c0]/30 flex items-center justify-center text-[#c0c0c0]/60 hover:border-[#c0c0c0] hover:text-[#c0c0c0] hover:bg-[#c0c0c0]/10"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social[0]}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
