import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import axios from 'axios'

const Home = () => {
  const [categories, setCategories] = useState([])
  const [categoryCompanies, setCategoryCompanies] = useState({}) // Store companies by category ID
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Step 1: Fetch all categories using AJAX
      const categoriesRes = await axios.get('http://localhost:8000/api/categories/', {
        timeout: 10000
      })
      const categoriesData = categoriesRes.data.results || categoriesRes.data
      setCategories(categoriesData)

      // Step 2: Fetch companies for each category using AJAX (parallel requests)
      const companiesByCategory = {}
      
      // Use Promise.all to fetch all companies in parallel for better performance
      await Promise.all(
        categoriesData.map(async (category) => {
          try {
            // Fetch companies for this specific category using AJAX
            const companiesRes = await axios.get(
              `http://localhost:8000/api/categories/${category.slug || category.id}/companies/`,
              { timeout: 10000 }
            )
            // Handle both paginated and non-paginated responses
            const companies = companiesRes.data.results || companiesRes.data || []
            companiesByCategory[category.id] = companies
            console.log(`Loaded ${companies.length} companies for ${category.name}`)
          } catch (error) {
            console.error(`Error fetching companies for category ${category.name}:`, error)
            // Fallback: Try fetching the full category which includes companies
            try {
              const categoryRes = await axios.get(
                `http://localhost:8000/api/categories/${category.slug || category.id}/`,
                { timeout: 10000 }
              )
              companiesByCategory[category.id] = categoryRes.data.companies || []
            } catch (e) {
              console.error(`Error fetching category ${category.name}:`, e)
              companiesByCategory[category.id] = []
            }
          }
        })
      )

      // Step 3: Update state with all companies organized by category
      setCategoryCompanies(companiesByCategory)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      setLoading(false)
    }
  }

  const getCompaniesByCategory = (categoryId) => {
    // Return companies for this category from the AJAX-loaded data
    return categoryCompanies[categoryId] || []
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-righason-gold text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Categories Section */}
      <section id="companies" className="py-20 bg-gradient-to-b from-black via-black/95 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">
              Our Industries
            </h2>
            <p className="text-xl text-righason-white/70 max-w-2xl mx-auto">
              Explore our diverse portfolio of 33 companies across 14 industry categories
            </p>
          </motion.div>

          {/* Categories with their Companies */}
          <div className="space-y-16">
            {categories.map((category, categoryIndex) => {
              const categoryCompanies = getCompaniesByCategory(category.id)
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  className="category-section"
                >
                  {/* Category Header */}
                  <div className="mb-8">
                    <Link
                      to={`/category/${category.slug || category.name.toLowerCase().replace(/ /g, '-').replace(/&/g, 'and')}`}
                      className="flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">{category.icon}</div>
                        <div>
                          <h3 className="text-3xl md:text-4xl font-bold text-righason-gold group-hover:text-righason-cyan transition-colors">
                            {category.name}
                          </h3>
                          {category.description && (
                            <p className="text-righason-white/70 text-sm mt-1">
                              {category.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-righason-cyan group-hover:translate-x-2 transition-transform">
                        <span className="text-sm font-semibold">View All</span>
                        <svg
                          className="w-5 h-5"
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
                    </Link>
                  </div>

                  {/* Companies Grid */}
                  {categoryCompanies.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {categoryCompanies.map((company, companyIndex) => (
                        <motion.div
                          key={company.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.5,
                            delay: companyIndex * 0.05,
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
                                <div className="mb-4 flex justify-center">
                                  <img
                                    src={company.logo}
                                    alt={company.name}
                                    className="w-16 h-16 object-contain"
                                  />
                                </div>
                              )}

                              <h4 className="text-lg font-bold mb-2 text-center text-righason-gold group-hover:text-righason-cyan transition-colors">
                                {company.name}
                              </h4>

                              <p className="text-righason-white/70 text-xs text-center line-clamp-2 mb-3">
                                {company.short_description || company.description?.substring(0, 80) + '...'}
                              </p>

                              {/* Arrow indicator */}
                              <div className="flex items-center justify-center text-righason-cyan group-hover:translate-x-2 transition-transform">
                                <span className="text-sm font-semibold">Learn More</span>
                                <svg
                                  className="w-4 h-4 ml-2"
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
                    <div className="text-center py-8 text-righason-white/50">
                      <p>No companies in this category yet.</p>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

