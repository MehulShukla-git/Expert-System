import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

const skills = [
  { name: 'Artificial Intelligence', level: 90 },
  { name: 'Machine Learning', level: 85 },
  { name: 'Expert Systems', level: 95 },
  { name: 'Python / JavaScript', level: 88 },
  { name: 'Web Development', level: 82 },
  { name: 'Data Science', level: 78 },
]

const links = [
  { icon: '🔗', label: 'GitHub', url: '#', color: '#00f0ff' },
  { icon: '💼', label: 'LinkedIn', url: '#', color: '#a855f7' },
  { icon: '📧', label: 'Email', url: '#', color: '#ec4899' },
  { icon: '🌐', label: 'Portfolio', url: '#', color: '#22c55e' },
]

export default function About() {
  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-title gradient-text mb-4">About the Creator</h1>
          <p className="section-subtitle mx-auto">
            The mind behind this interactive learning experience
          </p>
        </AnimatedSection>

        {/* Profile Card */}
        <AnimatedSection variant="scaleUp" delay={0.1} className="mb-12">
          <GlassCard className="p-10 text-center" glowColor="purple">
            <div className="relative inline-block mb-6">
              <motion.div
                className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/30 flex items-center justify-center text-5xl mx-auto"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                👨‍💻
              </motion.div>
              <motion.div
                className="absolute -inset-3 rounded-full border border-cyan-500/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <h2 className="text-3xl font-bold text-white mb-2">Mehul Shukla</h2>
            <p className="text-cyan-400 font-medium mb-4">AI & Technology Enthusiast</p>
            <p className="text-white/50 max-w-lg mx-auto leading-relaxed mb-8">
              Passionate about exploring the intersection of Artificial Intelligence and practical applications.
              This interactive platform was created to make learning about Expert Systems engaging and accessible.
              Through immersive animations, interactive games, and real-time simulations, the goal is to transform
              complex AI concepts into intuitive, hands-on experiences.
            </p>

            {/* Social Links */}
            <div className="flex justify-center gap-4">
              {links.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.url}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/3 border border-white/8 text-white/60 hover:text-white/90 text-sm transition-all"
                  style={{ '--hover-border': link.color }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = link.color + '60'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                >
                  <span>{link.icon}</span>
                  {link.label}
                </motion.a>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        {/* Skills */}
        <AnimatedSection variant="fadeUp" delay={0.2} className="mb-12">
          <GlassCard className="p-8">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Skills & Expertise</h3>
            <div className="space-y-4">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm text-white/70">{skill.name}</span>
                    <span className="text-sm text-cyan-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2.5">
                    <motion.div
                      className="h-2.5 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, #00f0ff, ${skill.level > 85 ? '#a855f7' : '#3b82f6'})`,
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        {/* Project Info */}
        <AnimatedSection variant="fadeUp" delay={0.3}>
          <GlassCard className="p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-4">About This Project</h3>
            <p className="text-white/50 leading-relaxed mb-6">
              This interactive educational platform was built to demonstrate the concepts of Expert Systems
              in Artificial Intelligence. It combines modern web technologies with engaging design patterns
              to create an immersive learning experience.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'React', icon: '⚛️' },
                { label: 'Tailwind CSS', icon: '🎨' },
                { label: 'Framer Motion', icon: '🎬' },
                { label: 'Recharts', icon: '📊' },
              ].map((tech, i) => (
                <div key={i} className="bg-black/20 rounded-xl p-3 border border-white/5">
                  <div className="text-2xl mb-1">{tech.icon}</div>
                  <div className="text-xs text-white/50">{tech.label}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </AnimatedSection>

        {/* Footer */}
        <div className="text-center mt-16 text-sm text-white/20">
          <p>Made with ❤️ by Mehul Shukla</p>
          <p className="mt-1">Expert System in AI — Interactive Learning Platform</p>
        </div>
      </div>
    </div>
  )
}
