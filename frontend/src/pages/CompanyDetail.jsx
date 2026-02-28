import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'

const CompanyDetail = () => {
  const { slug } = useParams()
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCompany()
  }, [slug])

  const fetchCompany = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/companies/${slug}/`)
      setCompany(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching company:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-righason-gold text-xl">Loading...</div>
      </div>
    )
  }

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-righason-gold mb-4">Company Not Found</h1>
          <Link to="/" className="text-righason-cyan hover:text-righason-pink transition-colors">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Image Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        {company.image ? (
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${company.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
          </motion.div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-righason-gold/20 via-righason-cyan/20 to-righason-pink/20" />
        )}

        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-center px-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient">
              {company.name}
            </h1>
            {company.category_name && (
              <p className="text-xl text-righason-gold">{company.category_name}</p>
            )}
          </motion.div>
        </div>

        {/* Glow borders */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-righason-pink to-transparent opacity-60" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-righason-cyan to-transparent opacity-60" />
        </div>
      </div>

      {/* Content Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-black/90 to-black/80 border-2 border-righason-gold/30 rounded-lg p-8 md:p-12 glow-hover"
            >
              {company.logo && (
                <div className="mb-8 flex justify-center">
                  <motion.img
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    src={company.logo}
                    alt={company.name}
                    className="w-32 h-32 object-contain"
                  />
                </div>
              )}

              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-righason-white/90 leading-relaxed whitespace-pre-line">
                  {company.description}
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-righason-gold/20">
                <Link
                  to="/"
                  className="inline-flex items-center text-righason-cyan hover:text-righason-pink transition-colors group"
                >
                  <svg
                    className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Back to Companies
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CompanyDetail

