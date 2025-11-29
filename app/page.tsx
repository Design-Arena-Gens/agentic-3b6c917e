'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Scene3D from './components/Scene3D'
import Slide1 from './components/Slide1'
import Slide2 from './components/Slide2'
import Slide3 from './components/Slide3'
import Slide4 from './components/Slide4'
import Slide5 from './components/Slide5'
import Slide6 from './components/Slide6'
import Slide7 from './components/Slide7'
import Slide8 from './components/Slide8'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const slides = [
    Slide1,
    Slide2,
    Slide3,
    Slide4,
    Slide5,
    Slide6,
    Slide7,
    Slide8,
  ]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        prevSlide()
      }
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (e.deltaY > 0) {
        nextSlide()
      } else if (e.deltaY < 0) {
        prevSlide()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [currentSlide])

  const nextSlide = () => {
    setDirection(1)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const CurrentSlideComponent = slides[currentSlide]

  return (
    <main style={{
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
      background: '#000'
    }}>
      <Scene3D slideIndex={currentSlide} />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          initial={{
            opacity: 0,
            x: direction > 0 ? 1000 : -1000,
            rotateY: direction > 0 ? 45 : -45,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            x: 0,
            rotateY: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            x: direction > 0 ? -1000 : 1000,
            rotateY: direction > 0 ? -45 : 45,
            scale: 0.8,
          }}
          transition={{
            duration: 1.2,
            ease: [0.68, -0.55, 0.265, 1.55]
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            perspective: '1000px',
          }}
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation UI */}
      <div style={{
        position: 'fixed',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
      }}>
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(0, 255, 255, 0.6)' }}
          whileTap={{ scale: 0.9 }}
          onClick={prevSlide}
          style={{
            background: 'rgba(0, 255, 255, 0.1)',
            border: '2px solid #00ffff',
            color: '#00ffff',
            padding: '12px 24px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            backdropFilter: 'blur(10px)',
          }}
        >
          ← PREV
        </motion.button>

        <div style={{
          display: 'flex',
          gap: '10px',
        }}>
          {slides.map((_, index) => (
            <motion.div
              key={index}
              onClick={() => {
                setDirection(index > currentSlide ? 1 : -1)
                setCurrentSlide(index)
              }}
              animate={{
                width: currentSlide === index ? '40px' : '12px',
                backgroundColor: currentSlide === index ? '#00ffff' : 'rgba(255, 255, 255, 0.3)',
              }}
              whileHover={{ scale: 1.2 }}
              style={{
                height: '12px',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(255, 0, 255, 0.6)' }}
          whileTap={{ scale: 0.9 }}
          onClick={nextSlide}
          style={{
            background: 'rgba(255, 0, 255, 0.1)',
            border: '2px solid #ff00ff',
            color: '#ff00ff',
            padding: '12px 24px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            backdropFilter: 'blur(10px)',
          }}
        >
          NEXT →
        </motion.button>
      </div>

      {/* Slide Counter */}
      <div style={{
        position: 'fixed',
        top: '40px',
        right: '40px',
        zIndex: 1000,
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#00ffff',
        textShadow: '0 0 10px rgba(0, 255, 255, 0.5)',
      }}>
        {currentSlide + 1} / {slides.length}
      </div>
    </main>
  )
}
