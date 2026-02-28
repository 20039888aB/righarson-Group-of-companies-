import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

const Hero = () => {
  const [heroImages, setHeroImages] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeroImages()
  }, [])

  useEffect(() => {
    if (heroImages.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
      }, 5000) // Change image every 5 seconds
      return () => clearInterval(interval)
    }
  }, [heroImages.length])

  const fetchHeroImages = async () => {
    // Default hero images from public folder - all 7 images for slideshow
    const defaultHeroImages = [
      { id: 1, image: '/images/hero_AI_Brain.jpeg', title: 'AI Innovation' },
      { id: 2, image: '/images/hero_download_11.jpeg', title: 'Technology' },
      { id: 3, image: '/images/hero_download_12.jpeg', title: 'Innovation' },
      { id: 4, image: '/images/hero_Internet_Technology_Blockchain_Background_Material_Wallpaper_Image_For_Free_Download___Pngtree.jpeg', title: 'Blockchain Technology' },
      { id: 5, image: '/images/hero_pexels_anniroenkae_2156881.jpg', title: 'Professional Excellence' },
      { id: 6, image: '/images/hero_pexels_optical_chemist_340351297_31314841.jpg', title: 'Scientific Innovation' },
      { id: 7, image: '/images/hero_pexels_roacunha_2531709.jpg', title: 'Modern Solutions' },
    ]

    try {
      const response = await axios.get('http://localhost:8000/api/hero-images/')
      const apiImages = response.data.results || response.data
      
      // Always use default images for slideshow, API images can be added later if needed
      if (apiImages && apiImages.length > 0) {
        // Combine API images with defaults
        setHeroImages([...defaultHeroImages, ...apiImages])
      } else {
        // Use default images for slideshow
        setHeroImages(defaultHeroImages)
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching hero images:', error)
      // Use default images for slideshow
      setHeroImages(defaultHeroImages)
      setLoading(false)
    }
  }

  if (loading && heroImages.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-righason-gold text-xl">Loading...</div>
      </div>
    )
  }

  const currentImage = heroImages[currentIndex] || heroImages[0]

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.1, opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <motion.img
            src={currentImage?.image || '/images/hero_AI_Brain.jpeg'}
            alt={currentImage?.title || 'Hero Background'}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              objectFit: 'cover',
              objectPosition: 'center center',
              width: '100%',
              height: '100%',
              minWidth: '100%',
              minHeight: '100%',
            }}
          />
          {/* Overlay gradient - reduced opacity for better visibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-center px-4"
        >
          {/* Glassmorphism Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="backdrop-blur-md bg-white/5 border border-white/30 rounded-2xl p-8 md:p-12 shadow-2xl"
            style={{
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)',
              backdropFilter: 'blur(10px) saturate(180%)',
              WebkitBackdropFilter: 'blur(10px) saturate(180%)',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-6xl md:text-8xl font-bold mb-4 text-gradient drop-shadow-2xl"
            >
              RIGHASON
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-2xl md:text-4xl font-semibold mb-2 text-righason-gold drop-shadow-xl"
            >
              GROUP OF COMPANIES
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-xl md:text-2xl text-righason-white drop-shadow-lg"
            >
              Building a Better Tomorrow
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Image indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex justify-center space-x-2">
          {heroImages.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-righason-gold w-12 glow-pink'
                  : 'bg-white/30 hover:bg-white/50 w-3'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>

      {/* Animated border glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-righason-pink to-transparent opacity-60 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-righason-cyan to-transparent opacity-60 animate-pulse" />
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-righason-pink to-transparent opacity-60 animate-pulse" />
        <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-righason-cyan to-transparent opacity-60 animate-pulse" />
      </div>
    </div>
  )
}

export default Hero

