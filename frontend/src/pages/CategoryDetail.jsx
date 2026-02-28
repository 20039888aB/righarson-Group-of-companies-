import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'

const CategoryDetail = () => {
  const { slug } = useParams()
  const [category, setCategory] = useState(null)
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategoryData()
  }, [slug])

  const fetchCategoryData = async () => {
    try {
      console.log('CategoryDetail - Fetching category with slug:', slug)
      
      // Fetch category data using AJAX
      let categoryResponse = null
      try {
        categoryResponse = await axios.get(`http://localhost:8000/api/categories/${slug}/`, {
          timeout: 10000
        })
        if (categoryResponse.data) {
          setCategory(categoryResponse.data)
          // Companies might be included in the response
          if (categoryResponse.data.companies && Array.isArray(categoryResponse.data.companies)) {
            setCompanies(categoryResponse.data.companies)
            setLoading(false)
            return
          }
        }
      } catch (e) {
        console.error('Category fetch failed, trying without slash:', e.message)
        try {
          categoryResponse = await axios.get(`http://localhost:8000/api/categories/${slug}`, {
            timeout: 10000
          })
          if (categoryResponse.data) {
            setCategory(categoryResponse.data)
            if (categoryResponse.data.companies && Array.isArray(categoryResponse.data.companies)) {
              setCompanies(categoryResponse.data.companies)
              setLoading(false)
              return
            }
          }
        } catch (e2) {
          console.error('Category not found by slug:', slug)
        }
      }
      
      // If companies not in category response, fetch them separately using AJAX
      try {
        console.log('CategoryDetail - Fetching companies for category via AJAX...')
        const companiesRes = await axios.get(`http://localhost:8000/api/categories/${slug}/companies/`, {
          timeout: 10000
        })
        const companiesData = companiesRes.data || []
        console.log('CategoryDetail - Companies loaded via AJAX:', companiesData.length)
        setCompanies(companiesData)
        
        // If category wasn't loaded, create a basic one
        if (!categoryResponse?.data) {
          setCategory({
            name: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
            slug: slug,
            description: 'Companies in this category',
            icon: '🏢',
          })
        }
      } catch (e) {
        console.error('CategoryDetail - Error fetching companies via AJAX:', e)
        setCompanies([])
      }
      
      setLoading(false)
    } catch (error) {
      console.error('CategoryDetail - Error:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-righason-gold text-xl">Loading...</div>
      </div>
    )
  }

  // Always show companies even if category is not found
  // Create a default category if none exists
  const displayCategory = category || {
    name: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    slug: slug,
    description: 'Companies in this category',
    icon: '🏢',
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Image Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        {displayCategory.image ? (
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${category.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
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
            <div className="text-6xl mb-4">{displayCategory.icon}</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient">
              {displayCategory.name}
            </h1>
            {displayCategory.description && (
              <p className="text-xl text-righason-white/90 max-w-3xl mx-auto">
                {displayCategory.description}
              </p>
            )}
          </motion.div>
        </div>

        {/* Glow borders */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-righason-pink to-transparent opacity-60" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-righason-cyan to-transparent opacity-60" />
        </div>
      </div>

      {/* Companies Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
                Companies in {displayCategory.name}
              </h2>
              <p className="text-xl text-righason-white/70 mb-6">
                {companies.length} {companies.length === 1 ? 'Company' : 'Companies'}
              </p>
              {displayCategory.description && (
                <p className="text-righason-white/80 max-w-3xl mx-auto">
                  {displayCategory.description}
                </p>
              )}
            </div>
          </motion.div>

          {companies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company, index) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <Link
                    to={`/company/${company.slug}`}
                    className="block relative overflow-hidden rounded-lg border-2 border-transparent glow-hover bg-gradient-to-br from-righason-black/80 to-righason-black p-6 h-full"
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-righason-pink/0 via-righason-cyan/0 to-righason-pink/0 group-hover:from-righason-pink/10 group-hover:via-righason-cyan/10 group-hover:to-righason-pink/10 transition-all duration-500 rounded-lg" />

                    {/* Content */}
                    <div className="relative z-10">
                      {company.logo && (
                        <div className="mb-4">
                          <img
                            src={company.logo}
                            alt={company.name}
                            className="w-16 h-16 object-contain"
                          />
                        </div>
                      )}

                      <h4 className="text-xl font-bold mb-2 text-righason-gold group-hover:text-righason-cyan transition-colors">
                        {company.name}
                      </h4>

                      <p className="text-righason-white/70 text-sm line-clamp-3">
                        {company.short_description || company.description?.substring(0, 120) + '...'}
                      </p>

                      {/* Arrow indicator */}
                      <div className="mt-4 flex items-center text-righason-cyan group-hover:translate-x-2 transition-transform">
                        <span className="text-sm font-semibold">Learn More</span>
                        <svg
                          className="w-5 h-5 ml-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-righason-white/70 text-xl mb-4">No companies found in this category yet.</p>
              <Link
                to="/"
                className="inline-flex items-center text-righason-cyan hover:text-righason-pink transition-colors"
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
                Back to All Categories
              </Link>
            </div>
          )}

          {/* Back Button */}
          <div className="mt-12 text-center">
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
              Back to All Categories
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CategoryDetail

