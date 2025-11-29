'use client'

import { motion } from 'framer-motion'

export default function Slide8() {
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
      {/* Animated background orbs */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            scale: [1, 2, 1],
            opacity: [0.1, 0.3, 0.1],
            x: [0, Math.sin(i * 2) * 100, 0],
            y: [0, Math.cos(i * 2) * 100, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: i * 2,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: i % 2 === 0
              ? 'radial-gradient(circle, #00ffff40, transparent)'
              : 'radial-gradient(circle, #ff00ff40, transparent)',
            filter: 'blur(60px)',
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, type: 'spring', stiffness: 100 }}
        style={{
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.h1
          animate={{
            textShadow: [
              '0 0 30px rgba(0, 255, 255, 1), 0 0 60px rgba(0, 255, 255, 0.8)',
              '0 0 60px rgba(255, 0, 255, 1), 0 0 120px rgba(255, 0, 255, 0.8)',
              '0 0 30px rgba(0, 255, 255, 1), 0 0 60px rgba(0, 255, 255, 0.8)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            fontSize: '140px',
            fontWeight: 900,
            background: 'linear-gradient(45deg, #00ffff, #ff00ff, #ffff00, #00ffff)',
            backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'gradientShift 5s ease infinite',
            marginBottom: '40px',
            letterSpacing: '15px',
          }}
        >
          THANK YOU
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{
            fontSize: '48px',
            fontWeight: 300,
            color: '#00ffff',
            marginBottom: '60px',
            letterSpacing: '5px',
          }}
        >
          Web Development: The Future is Now
        </motion.div>

        {/* Animated icons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginTop: '80px',
          fontSize: '60px',
        }}>
          {['💻', '🚀', '⚡', '🎨', '🌐'].map((icon, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
              whileHover={{
                scale: 1.5,
                rotate: 180,
              }}
              style={{
                cursor: 'pointer',
              }}
            >
              {icon}
            </motion.div>
          ))}
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            marginTop: '100px',
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
          }}
        >
          {[
            { icon: '🌐', label: 'Website' },
            { icon: '💼', label: 'LinkedIn' },
            { icon: '🐱', label: 'GitHub' },
            { icon: '📧', label: 'Email' },
          ].map((social, i) => (
            <motion.div
              key={social.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1, type: 'spring' }}
              whileHover={{
                scale: 1.2,
                y: -10,
                boxShadow: '0 10px 40px rgba(0, 255, 255, 0.4)',
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '30px',
                border: '2px solid #00ffff40',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <div style={{ fontSize: '40px' }}>{social.icon}</div>
              <div style={{
                fontSize: '16px',
                color: '#00ffff',
                fontWeight: 'bold',
              }}>
                {social.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            marginTop: '80px',
            fontSize: '28px',
            color: '#ff00ff',
            fontWeight: 300,
          }}
        >
          Keep Building • Keep Learning • Keep Creating
        </motion.div>
      </motion.div>

      {/* Particle explosion effect */}
      {[...Array(50)].map((_, i) => {
        const angle = (i / 50) * Math.PI * 2
        const distance = 300
        return (
          <motion.div
            key={i}
            animate={{
              x: [0, Math.cos(angle) * distance],
              y: [0, Math.sin(angle) * distance],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.02,
              ease: 'easeOut',
            }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: i % 2 === 0 ? '#00ffff' : '#ff00ff',
              boxShadow: `0 0 10px ${i % 2 === 0 ? '#00ffff' : '#ff00ff'}`,
            }}
          />
        )
      })}

      {/* Rotating rings */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ rotate: 360 }}
          transition={{
            duration: 10 + i * 5,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            width: `${400 + i * 150}px`,
            height: `${400 + i * 150}px`,
            border: '2px solid',
            borderColor: i % 2 === 0 ? '#00ffff20' : '#ff00ff20',
            borderRadius: '50%',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  )
}
