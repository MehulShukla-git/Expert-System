import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

function BrainVisualization() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const w = 400, h = 400
    canvas.width = w
    canvas.height = h

    const nodes = []
    const nodeCount = 40
    const centerX = w / 2, centerY = h / 2

    for (let i = 0; i < nodeCount; i++) {
      const angle = (Math.PI * 2 / nodeCount) * i + Math.random() * 0.5
      const radius = 60 + Math.random() * 100
      nodes.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        baseX: centerX + Math.cos(angle) * radius,
        baseY: centerY + Math.sin(angle) * radius,
        radius: 2 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.01 + Math.random() * 0.02,
      })
    }

    let frame = 0
    function draw() {
      ctx.clearRect(0, 0, w, h)
      frame++

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        n.x = n.baseX + Math.sin(frame * n.speed + n.phase) * 8
        n.y = n.baseY + Math.cos(frame * n.speed + n.phase) * 8

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.4
            const pulse = Math.sin(frame * 0.03 + i * 0.5) * 0.3 + 0.7
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * pulse})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const pulse = Math.sin(frame * 0.05 + n.phase) * 0.5 + 0.5
        const glow = 4 + pulse * 8

        // Glow
        ctx.beginPath()
        ctx.arc(n.x, n.y, glow, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 240, 255, ${0.05 + pulse * 0.05})`
        ctx.fill()

        // Core
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 240, 255, ${0.6 + pulse * 0.4})`
        ctx.fill()
      }

      // Center glow
      const centerPulse = Math.sin(frame * 0.02) * 0.3 + 0.7
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 80)
      gradient.addColorStop(0, `rgba(168, 85, 247, ${0.15 * centerPulse})`)
      gradient.addColorStop(0.5, `rgba(0, 240, 255, ${0.05 * centerPulse})`)
      gradient.addColorStop(1, 'transparent')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)

      requestAnimationFrame(draw)
    }
    draw()
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
      style={{ imageRendering: 'auto' }}
    />
  )
}

const features = [
  {
    icon: '🧠',
    title: 'Knowledge Base',
    desc: 'Stores domain-specific knowledge as facts and rules for intelligent decision making.',
  },
  {
    icon: '⚙️',
    title: 'Inference Engine',
    desc: 'Applies logical rules to the knowledge base to derive new conclusions.',
  },
  {
    icon: '💬',
    title: 'User Interface',
    desc: 'Provides interaction between users and the expert system for queries and explanations.',
  },
  {
    icon: '🔍',
    title: 'Explanation Facility',
    desc: 'Explains the reasoning process and how conclusions were reached.',
  },
]

const stats = [
  { value: '1970s', label: 'First Developed' },
  { value: '500+', label: 'Rules in MYCIN' },
  { value: '65%', label: 'Diagnosis Accuracy' },
  { value: '8+', label: 'Tabs to Explore' },
]

export default function Home() {
  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <AnimatedSection variant="fadeUp">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-xs font-medium text-cyan-400">Interactive Learning Platform</span>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.1}>
              <h1 className="text-5xl md:text-7xl font-black leading-tight mb-4">
                <span className="gradient-text">Expert System</span>
                <br />
                <span className="text-white/90">in AI</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.2}>
              <p className="text-lg text-white/50 max-w-lg mb-8 leading-relaxed">
                Learn, Play, and Explore Intelligence. Dive into the world of knowledge-based
                systems through immersive animations and interactive experiences.
              </p>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.3}>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button className="btn-neon">
                  🚀 Start Exploring
                </button>
                <button className="btn-primary">
                  🎮 Play Games
                </button>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection variant="scaleUp" delay={0.2} className="flex-1 flex justify-center">
            <div className="relative">
              {/* Outer glow rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full border border-cyan-500/10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full border border-purple-500/10"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <BrainVisualization />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} variant="fadeUp" delay={i * 0.1}>
              <GlassCard className="p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* What is an Expert System */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="section-title gradient-text mb-4">What is an Expert System?</h2>
            <p className="section-subtitle mx-auto">
              An expert system is a computer program that emulates the decision-making ability
              of a human expert using knowledge representation and inference techniques.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <AnimatedSection key={i} variant={i % 2 === 0 ? 'slideLeft' : 'slideRight'} delay={i * 0.1}>
                <GlassCard className="p-8" glowColor={['cyan', 'purple', 'pink', 'green'][i]}>
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-white/50 leading-relaxed">{f.desc}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="section-title gradient-text mb-4">How Expert Systems Work</h2>
            <p className="section-subtitle mx-auto">
              A step-by-step process of reasoning and decision-making
            </p>
          </AnimatedSection>

          {[
            { step: '01', title: 'User Input', desc: 'The user inputs a problem or query through the user interface.', icon: '📝' },
            { step: '02', title: 'Knowledge Retrieval', desc: 'The system retrieves relevant facts and rules from the knowledge base.', icon: '📖' },
            { step: '03', title: 'Inference Processing', desc: 'The inference engine applies logical rules using forward or backward chaining.', icon: '🔄' },
            { step: '04', title: 'Conclusion', desc: 'The system derives a conclusion and presents the reasoning to the user.', icon: '✅' },
          ].map((item, i) => (
            <AnimatedSection key={i} variant="fadeUp" delay={i * 0.15}>
              <div className="flex items-start gap-6 mb-8 group">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/20 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:border-cyan-500/50 transition-all duration-300">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-mono text-cyan-500/60 mb-1">STEP {item.step}</div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-white/50">{item.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Footer tagline */}
      <section className="py-20 px-6 text-center">
        <AnimatedSection variant="scaleUp">
          <h2 className="text-3xl md:text-4xl font-bold text-white/80 mb-4">
            Ready to explore <span className="gradient-text">Expert Systems</span>?
          </h2>
          <p className="text-white/40 mb-8">Navigate through the tabs above to begin your journey.</p>
        </AnimatedSection>
      </section>
    </div>
  )
}
