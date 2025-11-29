'use client'

import { motion } from 'framer-motion'

export default function Slide4() {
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
      {/* Background grid effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        animation: 'gridMove 20s linear infinite',
      }} />

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, type: 'spring' }}
        style={{
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.h2
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            fontSize: '100px',
            fontWeight: 900,
            background: 'linear-gradient(45deg, #00ffff, #ff00ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '60px',
            textTransform: 'uppercase',
            letterSpacing: '12px',
          }}
        >
          My Project
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{
            fontSize: '48px',
            color: '#00ffff',
            fontWeight: 'bold',
            marginBottom: '80px',
            textShadow: '0 0 30px rgba(0, 255, 255, 0.6)',
          }}
        >
          🎵 Interactive Music Player
        </motion.div>

        {/* Feature boxes */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          {[
            { icon: '🎵', title: 'Music Player', color: '#00ffff' },
            { icon: '📱', title: 'Responsive UI', color: '#ff00ff' },
            { icon: '🌐', title: 'Social Links', color: '#ffff00' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.2, duration: 0.8 }}
              whileHover={{
                scale: 1.1,
                boxShadow: `0 0 40px ${item.color}`,
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '40px',
                border: `2px solid ${item.color}`,
                cursor: 'pointer',
              }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                style={{
                  fontSize: '60px',
                  marginBottom: '20px',
                }}
              >
                {item.icon}
              </motion.div>
              <div style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: item.color,
                textShadow: `0 0 20px ${item.color}`,
              }}>
                {item.title}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            marginTop: '80px',
            fontSize: '28px',
            color: '#ffffff80',
            fontWeight: 300,
          }}
        >
          Built with modern web technologies
        </motion.div>
      </motion.div>

      {/* Floating musical notes */}
      {['🎵', '🎶', '🎸', '🎹', '🎤'].map((note, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            rotate: [0, 360],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
          style={{
            position: 'absolute',
            fontSize: '40px',
            left: `${20 + i * 15}%`,
            top: `${20 + i * 10}%`,
          }}
        >
          {note}
        </motion.div>
      ))}

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
      `}</style>
    </div>
  )
}
