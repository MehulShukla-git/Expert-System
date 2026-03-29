import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover3d = true, glowColor = 'cyan' }) {
  const cardRef = useRef(null)
  const [transform, setTransform] = useState('')
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const colorMap = {
    cyan: 'rgba(0, 240, 255, 0.15)',
    purple: 'rgba(168, 85, 247, 0.15)',
    pink: 'rgba(236, 72, 153, 0.15)',
    green: 'rgba(34, 197, 94, 0.15)',
  }

  const handleMouseMove = (e) => {
    if (!hover3d || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`)
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card relative overflow-hidden ${className}`}
      style={{
        transform: hover3d ? transform : undefined,
        transition: 'transform 0.15s ease-out',
      }}
    >
      {/* Dynamic glow effect */}
      {hover3d && (
        <div
          className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${colorMap[glowColor] || colorMap.cyan}, transparent 50%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
