'use client'

import { motion } from 'framer-motion'

export default function Slide7() {
  const techStack = [
    { name: 'HTML5', level: 95, color: '#e34f26' },
    { name: 'CSS3', level: 90, color: '#1572b6' },
    { name: 'JavaScript', level: 88, color: '#f7df1e' },
    { name: 'React', level: 85, color: '#61dafb' },
    { name: 'Responsive Design', level: 92, color: '#00ffff' },
    { name: 'Web Audio API', level: 80, color: '#ff00ff' },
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
      {/* Scan line effect */}
      <motion.div
        animate={{
          top: ['-100%', '200%'],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #00ffff, transparent)',
          boxShadow: '0 0 20px #00ffff',
        }}
      />

      <motion.h2
        initial={{ opacity: 0, rotateX: -90 }}
        animate={{ opacity: 1, rotateX: 0 }}
        transition={{ duration: 1, type: 'spring' }}
        style={{
          fontSize: '90px',
          fontWeight: 900,
          background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '100px',
          textTransform: 'uppercase',
          letterSpacing: '10px',
          textAlign: 'center',
        }}
      >
        Technical Stack
      </motion.h2>

      <div style={{
        width: '100%',
        maxWidth: '1200px',
      }}>
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, x: -200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.8,
              type: 'spring',
            }}
            style={{
              marginBottom: '40px',
              position: 'relative',
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px',
            }}>
              <motion.span
                whileHover={{ scale: 1.1, x: 10 }}
                style={{
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: tech.color,
                  textShadow: `0 0 20px ${tech.color}`,
                }}
              >
                {tech.name}
              </motion.span>
              <motion.span
                animate={{
                  textShadow: [
                    `0 0 10px ${tech.color}`,
                    `0 0 30px ${tech.color}`,
                    `0 0 10px ${tech.color}`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  fontSize: '28px',
                  fontWeight: 'bold',
                  color: tech.color,
                }}
              >
                {tech.level}%
              </motion.span>
            </div>

            {/* Progress bar container */}
            <div style={{
              width: '100%',
              height: '30px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '15px',
              overflow: 'hidden',
              position: 'relative',
              border: `1px solid ${tech.color}40`,
            }}>
              {/* Progress bar fill */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${tech.level}%` }}
                transition={{
                  delay: index * 0.15 + 0.3,
                  duration: 1.5,
                  ease: 'easeOut',
                }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${tech.color}, ${tech.color}cc)`,
                  borderRadius: '15px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Shimmer effect */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                    repeatDelay: 1,
                  }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '50%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                  }}
                />

                {/* Glow effect */}
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '30px',
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.5)',
                    filter: 'blur(10px)',
                  }}
                />
              </motion.div>

              {/* Particles */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    x: ['0%', '100%'],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.4 + index * 0.1,
                    ease: 'linear',
                  }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: tech.color,
                    boxShadow: `0 0 10px ${tech.color}`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hexagon grid background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.1,
        backgroundImage: `
          repeating-linear-gradient(0deg, #00ffff 0px, #00ffff 1px, transparent 1px, transparent 60px),
          repeating-linear-gradient(60deg, #ff00ff 0px, #ff00ff 1px, transparent 1px, transparent 60px),
          repeating-linear-gradient(-60deg, #00ffff 0px, #00ffff 1px, transparent 1px, transparent 60px)
        `,
        zIndex: -1,
      }} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '80px',
          fontSize: '24px',
          color: '#ffffff60',
          textAlign: 'center',
        }}
      >
        Built with modern web standards and best practices
      </motion.div>
    </div>
  )
}
