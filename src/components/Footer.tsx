import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      className="border-t border-[#c0c0c0]/10 py-12"
      style={{ backgroundColor: '#a9a9a9' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-display text-2xl text-gradient mb-4">StageVoice</h3>
            <p className="text-[#c0c0c0]/60 text-sm">Premium performing arts training in London.</p>
          </div>
          <div>
            <h4 className="font-semibold text-[#c0c0c0] mb-4 uppercase text-sm tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm text-[#c0c0c0]/60">
              <li><a href="#services" className="hover:text-[#c0c0c0]">Singing Lessons</a></li>
              <li><a href="#services" className="hover:text-[#c0c0c0]">Acting Lessons</a></li>
              <li><a href="#services" className="hover:text-[#c0c0c0]">Headshots</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#c0c0c0] mb-4 uppercase text-sm tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm text-[#c0c0c0]/60">
              <li>hello@stagevoice.studio</li>
              <li>+44 (0)20 1234 5678</li>
              <li>London, UK</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#c0c0c0] mb-4 uppercase text-sm tracking-wider">Follow</h4>
            <div className="flex gap-3">
              {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="w-8 h-8 rounded-full border border-[#c0c0c0]/30 flex items-center justify-center text-xs font-bold hover:border-[#c0c0c0] hover:text-[#c0c0c0]"
                  whileHover={{ scale: 1.1 }}
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-[#c0c0c0]/10 pt-8 text-center text-[#c0c0c0]/40 text-sm">
          <p>&copy; {year} StageVoice Studio. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  )
}
