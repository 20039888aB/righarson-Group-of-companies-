import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-black/90 border-t border-righason-gold/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img 
                src="/images/companies/logos/RIGHASON Group Logo Design.png" 
                alt="Righason Group Logo" 
                className="h-12 md:h-16 object-contain mb-4 opacity-90 hover:opacity-100 transition-opacity"
                onError={(e) => {
                  // Fallback to text if image doesn't load
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'block'
                }}
              />
              <h3 className="text-2xl font-bold text-gradient mb-4 hidden">RIGHASON</h3>
            </Link>
            <p className="text-righason-white/70 mb-4">
              Building a Better Tomorrow
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-semibold text-righason-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-righason-white/70 hover:text-righason-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#companies" className="text-righason-white/70 hover:text-righason-gold transition-colors">
                  Companies
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-xl font-semibold text-righason-gold mb-4">Contact</h4>
            <p className="text-righason-white/70">
              For inquiries and partnerships, please contact us through our official channels.
            </p>
          </motion.div>
        </div>
        
        {/* Centered Copyright */}
        <div className="mt-12 pt-8 border-t border-righason-gold/20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center text-sm text-righason-white/50"
          >
            © 2025 Righason Group of Companies. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

