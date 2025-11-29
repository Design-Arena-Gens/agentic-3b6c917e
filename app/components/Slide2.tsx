'use client'

import { motion } from 'framer-motion'

export default function Slide2() {
  const technologies = [
    { name: 'HTML5', color: '#e34f26', icon: '🌐' },
    { name: 'CSS3', color: '#1572b6', icon: '🎨' },
    { name: 'JavaScript', color: '#f7df1e', icon: '⚡' },
    { name: 'React', color: '#61dafb', icon: '⚛️' },
    { name: 'Node.js', color: '#339933', icon: '🟢' },
    { name: 'TypeScript', color: '#3178c6', icon: '📘' },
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
      <motion.h2
        initial={{ opacity: 0, x: -200 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, type: 'spring', stiffness: 100 }}
        style={{
          fontSize: '80px',
          fontWeight: 900,
          background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '80px',
          textTransform: 'uppercase',
          letterSpacing: '8px',
        }}
      >
        Core Technologies
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px',
        maxWidth: '1200px',
      }}>
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0, rotateY: -180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              delay: index * 0.2,
              duration: 0.8,
              type: 'spring',
              stiffness: 150,
            }}
            whileHover={{
              scale: 1.1,
              rotateZ: 5,
              boxShadow: `0 0 60px ${tech.color}`,
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center',
              border: `2px solid ${tech.color}`,
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                fontSize: '80px',
                marginBottom: '20px',
              }}
            >
              {tech.icon}
            </motion.div>

            <motion.div
              style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: tech.color,
                textShadow: `0 0 20px ${tech.color}`,
              }}
            >
              {tech.name}
            </motion.div>

            {/* Animated background particles */}
            <motion.div
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '200px',
                height: '200px',
                background: `radial-gradient(circle, ${tech.color}40, transparent)`,
                zIndex: -1,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Floating text effect */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          bottom: '100px',
          fontSize: '24px',
          color: '#ffffff60',
          fontWeight: 300,
          textAlign: 'center',
        }}
      >
        The foundation of modern web development
      </motion.div>
    </div>
  )
}
