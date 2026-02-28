import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const CategoryCard = ({ category, companies, index }) => {
  // Use slug from category if available, otherwise generate it
  const categorySlug = category.slug || 
    category.name.toLowerCase()
      .replace(/ /g, '-')
      .replace(/&/g, 'and')
      .replace(/,/g, '')
      .replace(/\//g, '-')

  console.log('CategoryCard - Category:', category.name, 'Slug:', categorySlug)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group"
    >
      <Link
        to={`/category/${categorySlug}`}
        className="block relative overflow-hidden rounded-xl border-2 border-transparent glow-hover bg-gradient-to-br from-righason-black/90 to-righason-black h-full"
      >
        {/* Background Image */}
        {category.image && (
          <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/90" />
          </div>
        )}

        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-righason-pink/0 via-righason-cyan/0 to-righason-pink/0 group-hover:from-righason-pink/10 group-hover:via-righason-cyan/10 group-hover:to-righason-pink/10 transition-all duration-500 rounded-xl" />

        {/* Content */}
        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-start justify-between mb-4">
            <div className="text-5xl mb-4">{category.icon}</div>
            <span className="text-righason-gold/70 text-sm font-semibold">
              {companies.length} {companies.length === 1 ? 'Company' : 'Companies'}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold mb-3 text-righason-gold group-hover:text-righason-cyan transition-colors">
            {category.name}
          </h3>

          {category.description && (
            <p className="text-righason-white/70 text-sm mb-4 line-clamp-2">
              {category.description}
            </p>
          )}

          {/* Company preview list */}
          {companies.length > 0 && (
            <div className="mt-4 pt-4 border-t border-righason-gold/20">
              <p className="text-xs text-righason-white/50 mb-2">Featured Companies:</p>
              <div className="flex flex-wrap gap-2">
                {companies.slice(0, 3).map((company) => (
                  <span
                    key={company.id}
                    className="text-xs px-2 py-1 bg-righason-gold/20 text-righason-gold rounded border border-righason-gold/30"
                  >
                    {company.name.replace('Righason ', '')}
                  </span>
                ))}
                {companies.length > 3 && (
                  <span className="text-xs px-2 py-1 bg-righason-cyan/20 text-righason-cyan rounded border border-righason-cyan/30">
                    +{companies.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Arrow indicator */}
          <div className="mt-6 flex items-center text-righason-cyan group-hover:translate-x-2 transition-transform">
            <span className="text-sm font-semibold">View All Companies</span>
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
  )
}

export default CategoryCard

