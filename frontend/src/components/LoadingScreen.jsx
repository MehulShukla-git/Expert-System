import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[200] bg-[#030712] flex flex-col items-center justify-center">
      {/* Rotating rings */}
      <div className="relative w-40 h-40">
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-cyan-500/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border-2 border-purple-500/40"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-8 rounded-full border-2 border-cyan-400/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
        {/* Center brain icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-4xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🧠
          </motion.div>
        </div>
      </div>

      {/* Text */}
      <motion.h2
        className="mt-8 text-xl font-semibold gradient-text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Expert System
      </motion.h2>
      <motion.p
        className="mt-2 text-sm text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Initializing AI modules...
      </motion.p>

      {/* Loading dots */}
      <div className="ai-loading mt-6">
        <span></span><span></span><span></span>
      </div>
    </div>
  )
}
