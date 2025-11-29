'use client'

import { motion } from 'framer-motion'

export default function Slide6() {
  const features = [
    { icon: '🎨', title: 'Custom Design', desc: 'Unique visual identity' },
    { icon: '⚡', title: 'Fast Loading', desc: 'Optimized performance' },
    { icon: '📱', title: 'Mobile First', desc: 'Perfect on all devices' },
    { icon: '🔊', title: 'Audio Controls', desc: 'Smooth playback' },
    { icon: '🌈', title: 'Gradient Effects', desc: 'Modern aesthetics' },
    { icon: '🔗', title: 'Social Integration', desc: 'Connected experience' },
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
      {/* Animated background */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.2), transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255, 0, 255, 0.2), transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.2), transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        style={{
          position: 'absolute',
          inset: 0,
        }}
      />

      <motion.div
        initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
        animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      >
        <motion.h2
          animate={{
            textShadow: [
              '0 0 20px rgba(0, 255, 255, 0.8)',
              '0 0 40px rgba(255, 0, 255, 0.8)',
              '0 0 20px rgba(0, 255, 255, 0.8)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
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
          Key Features
        </motion.h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px',
        maxWidth: '1400px',
        position: 'relative',
        zIndex: 1,
      }}>
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{
              opacity: 0,
              scale: 0,
              rotateY: -180,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotateY: 0,
            }}
            transition={{
              delay: index * 0.15,
              duration: 0.8,
              type: 'spring',
              stiffness: 100,
            }}
            whileHover={{
              scale: 1.1,
              rotateZ: 5,
              y: -10,
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(30px)',
              borderRadius: '25px',
              padding: '50px 30px',
              textAlign: 'center',
              border: '2px solid transparent',
              borderImage: 'linear-gradient(135deg, #00ffff, #ff00ff) 1',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
            }}
          >
            {/* Glowing orb effect */}
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.2,
              }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '150px',
                height: '150px',
                background: index % 2 === 0
                  ? 'radial-gradient(circle, #00ffff40, transparent)'
                  : 'radial-gradient(circle, #ff00ff40, transparent)',
                borderRadius: '50%',
              }}
            />

            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{
                fontSize: '70px',
                marginBottom: '20px',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {feature.icon}
            </motion.div>

            <motion.h3
              style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: '15px',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {feature.title}
            </motion.h3>

            <motion.p
              style={{
                fontSize: '18px',
                color: '#ffffff90',
                position: 'relative',
                zIndex: 1,
                fontWeight: 300,
              }}
            >
              {feature.desc}
            </motion.p>

            {/* Scanning line effect */}
            <motion.div
              animate={{
                top: ['-100%', '200%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
                delay: index * 0.3,
              }}
              style={{
                position: 'absolute',
                left: 0,
                width: '100%',
                height: '100px',
                background: 'linear-gradient(180deg, transparent, rgba(0, 255, 255, 0.3), transparent)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Energy particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [Math.random() * window.innerHeight, -100],
            x: [
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
            ],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: i % 2 === 0 ? '#00ffff' : '#ff00ff',
            boxShadow: `0 0 10px ${i % 2 === 0 ? '#00ffff' : '#ff00ff'}`,
          }}
        />
      ))}
    </div>
  )
}
