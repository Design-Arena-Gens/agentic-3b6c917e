'use client'

import { motion } from 'framer-motion'

export default function Slide5() {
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
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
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
        }}
      >
        Project Showcase
      </motion.h2>

      {/* Mockup browser window */}
      <motion.div
        initial={{ opacity: 0, y: 100, rotateX: -60 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ delay: 0.3, duration: 1.2, type: 'spring' }}
        whileHover={{ scale: 1.02, boxShadow: '0 20px 80px rgba(0, 255, 255, 0.3)' }}
        style={{
          width: '90%',
          maxWidth: '1400px',
          background: 'rgba(20, 20, 40, 0.9)',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '2px solid #00ffff',
          boxShadow: '0 10px 60px rgba(0, 255, 255, 0.2)',
        }}
      >
        {/* Browser header */}
        <div style={{
          background: 'linear-gradient(90deg, #1a1a2e, #16213e)',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          borderBottom: '1px solid #00ffff40',
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <motion.div
              whileHover={{ scale: 1.3 }}
              style={{
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: '#ff5f56',
              }}
            />
            <motion.div
              whileHover={{ scale: 1.3 }}
              style={{
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: '#ffbd2e',
              }}
            />
            <motion.div
              whileHover={{ scale: 1.3 }}
              style={{
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: '#27c93f',
              }}
            />
          </div>
          <div style={{
            flex: 1,
            background: '#0a0a15',
            padding: '8px 20px',
            borderRadius: '10px',
            color: '#00ffff',
            fontSize: '14px',
            marginLeft: '20px',
          }}>
            🔒 https://my-music-player.app
          </div>
        </div>

        {/* Screenshot placeholder */}
        <div style={{
          padding: '60px',
          background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
          minHeight: '500px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Simulated music player interface */}
          <motion.div
            animate={{
              boxShadow: [
                '0 0 40px rgba(0, 255, 255, 0.5)',
                '0 0 80px rgba(255, 0, 255, 0.5)',
                '0 0 40px rgba(0, 255, 255, 0.5)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              width: '80%',
              maxWidth: '600px',
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(20px)',
              borderRadius: '30px',
              padding: '40px',
              border: '2px solid #00ffff40',
            }}
          >
            {/* Album art */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                width: '100%',
                aspectRatio: '1',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '20px',
                marginBottom: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '120px',
              }}
            >
              🎵
            </motion.div>

            {/* Song info */}
            <div style={{
              textAlign: 'center',
              marginBottom: '30px',
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: '10px',
              }}>
                Now Playing
              </div>
              <div style={{
                fontSize: '20px',
                color: '#00ffff',
              }}>
                Your Favorite Track
              </div>
            </div>

            {/* Controls */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              fontSize: '40px',
            }}>
              {['⏮️', '⏯️', '⏭️'].map((icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  style={{ cursor: 'pointer' }}
                >
                  {icon}
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              marginTop: '30px',
              fontSize: '30px',
            }}>
              {['📘', '📸', '🐦', '💼'].map((icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    cursor: 'pointer',
                    background: 'rgba(255, 255, 255, 0.1)',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {icon}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Animated waves */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scaleX: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '100px',
                background: `linear-gradient(90deg, #00ffff${30 - i * 5}, #ff00ff${30 - i * 5})`,
                transformOrigin: 'center',
              }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          marginTop: '50px',
          fontSize: '24px',
          color: '#ffffff80',
          textAlign: 'center',
        }}
      >
        Fully functional music player with social media integration
      </motion.div>
    </div>
  )
}
