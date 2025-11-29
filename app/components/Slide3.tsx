'use client'

import { motion } from 'framer-motion'

export default function Slide3() {
  const features = [
    {
      title: 'Responsive Design',
      desc: 'Adapts to any screen size',
      icon: '📱',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Fast Performance',
      desc: 'Optimized for speed',
      icon: '⚡',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'Modern UI/UX',
      desc: 'Beautiful interfaces',
      icon: '✨',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      title: 'SEO Optimized',
      desc: 'Better search rankings',
      icon: '🔍',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
  ]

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
      padding: '80px',
    }}>
      {/* Title with mask effect */}
      <motion.div
        initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
        animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        style={{
          marginBottom: '100px',
        }}
      >
        <motion.h2
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          style={{
            fontSize: '90px',
            fontWeight: 900,
            background: 'linear-gradient(90deg, #00ffff, #ff00ff, #ffff00, #00ffff)',
            backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textTransform: 'uppercase',
            letterSpacing: '10px',
            textAlign: 'center',
          }}
        >
          Modern Web Features
        </motion.h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '50px',
        maxWidth: '1400px',
      }}>
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 100, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.8,
              type: 'spring',
              stiffness: 100,
            }}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
            style={{
              background: feature.gradient,
              borderRadius: '30px',
              padding: '60px',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
            }}
          >
            {/* Glowing effect */}
            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.3), transparent 70%)',
              }}
            />

            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                fontSize: '80px',
                marginBottom: '20px',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {feature.icon}
            </motion.div>

            <motion.h3
              style={{
                fontSize: '42px',
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: '15px',
                position: 'relative',
                zIndex: 1,
                textShadow: '0 4px 20px rgba(0,0,0,0.3)',
              }}
            >
              {feature.title}
            </motion.h3>

            <motion.p
              style={{
                fontSize: '24px',
                color: '#ffffffcc',
                position: 'relative',
                zIndex: 1,
                fontWeight: 300,
              }}
            >
              {feature.desc}
            </motion.p>

            {/* Animated border */}
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                position: 'absolute',
                inset: '-2px',
                background: 'linear-gradient(90deg, transparent, #fff, transparent)',
                borderRadius: '30px',
                opacity: 0.3,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Animated particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.sin(i) * 50, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i * 0.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.1,
          }}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#00ffff',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  )
}
