'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Slide1() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Glitch Effect Background */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 255, 0.1), transparent 70%)',
        animation: 'pulse 4s ease-in-out infinite',
      }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotateX: -90 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1.5, ease: [0.68, -0.55, 0.265, 1.55] }}
        style={{
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <motion.h1
          animate={{
            textShadow: [
              '0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(0, 255, 255, 0.6)',
              '0 0 40px rgba(255, 0, 255, 0.8), 0 0 80px rgba(255, 0, 255, 0.6)',
              '0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(0, 255, 255, 0.6)',
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            fontSize: '120px',
            fontWeight: 900,
            background: 'linear-gradient(45deg, #00ffff, #ff00ff, #00ffff)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'gradientMove 3s ease infinite',
            marginBottom: '20px',
            letterSpacing: '10px',
          }}
        >
          WEB DEVELOPMENT
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{
            fontSize: '36px',
            fontWeight: 300,
            color: '#00ffff',
            textTransform: 'uppercase',
            letterSpacing: '8px',
            marginTop: '20px',
          }}
        >
          The Future is Now
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{
            marginTop: '60px',
            fontSize: '24px',
            color: '#ff00ff',
            fontWeight: 200,
          }}
        >
          Press <span style={{ color: '#00ffff', fontWeight: 'bold' }}>SPACE</span> or{' '}
          <span style={{ color: '#00ffff', fontWeight: 'bold' }}>→</span> to continue
        </motion.div>
      </motion.div>

      {/* Animated Circles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            scale: [1, 2, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.6,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            border: '2px solid #00ffff',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      <style jsx>{`
        @keyframes gradientMove {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
