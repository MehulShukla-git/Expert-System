import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

const caseStudies = [
  {
    id: 'medical',
    title: 'Medical Diagnosis',
    icon: '🏥',
    color: '#00f0ff',
    image: '🧬',
    summary: 'Expert systems revolutionized medical diagnosis by encoding clinical knowledge into IF-THEN rules.',
    overview: 'Medical expert systems like MYCIN and CADUCEUS demonstrated that AI could assist doctors in diagnosing diseases with comparable accuracy. These systems encode years of clinical experience into rule-based knowledge, enabling faster and more consistent diagnoses.',
    systems: [
      { name: 'MYCIN', year: '1972', desc: 'Diagnosed bacterial infections and recommended antibiotics at Stanford University.' },
      { name: 'CADUCEUS', year: '1984', desc: 'Covered 500+ diseases with broad internal medicine knowledge base.' },
      { name: 'DXplain', year: '1986', desc: 'Clinical decision support system still used at Massachusetts General Hospital.' },
    ],
    impact: [
      'Reduced diagnostic errors by up to 30%',
      'Enabled standardized treatment protocols',
      'Made specialist knowledge available in remote areas',
      'Trained medical students with real case scenarios',
    ],
    challenges: ['Liability concerns in patient care', 'Difficulty encoding subtle clinical judgment', 'Resistance from medical professionals'],
  },
  {
    id: 'banking',
    title: 'Banking & Finance',
    icon: '🏦',
    color: '#a855f7',
    image: '💳',
    summary: 'Financial institutions use expert systems for credit assessment, fraud detection, and risk management.',
    overview: 'Banks were early adopters of expert systems for automating complex financial decisions. From loan approvals to fraud detection, these systems processes thousands of decisions daily with consistency and speed that human analysts cannot match.',
    systems: [
      { name: 'COMPASS', year: '1985', desc: 'Automated credit scoring and loan approval at major US banks.' },
      { name: 'Fraud Detection ES', year: '1990s', desc: 'Real-time transaction monitoring and anomaly detection systems.' },
      { name: 'Risk Assessment ES', year: '2000s', desc: 'Comprehensive risk evaluation for investment portfolios.' },
    ],
    impact: [
      'Processed loan applications 10x faster than manual review',
      'Reduced fraud losses by 40-60%',
      'Ensured regulatory compliance consistency',
      'Enabled 24/7 automated financial decision making',
    ],
    challenges: ['Rapidly changing financial regulations', 'Bias in encoded rules', 'Need for continuous rule updates'],
  },
  {
    id: 'industrial',
    title: 'Industrial Troubleshooting',
    icon: '🏭',
    color: '#ec4899',
    image: '⚙️',
    summary: 'Manufacturing and industrial sectors use expert systems for equipment diagnosis and process optimization.',
    overview: 'XCON (also known as R1) at Digital Equipment Corporation was one of the most successful commercial expert systems. It configured VAX computer systems with 95%+ accuracy, saving the company $40 million annually. Industrial expert systems continue to optimize manufacturing processes worldwide.',
    systems: [
      { name: 'XCON/R1', year: '1980', desc: 'Configured computer systems at DEC with 2,500+ rules, saving $40M/year.' },
      { name: 'DELTA/CATS', year: '1983', desc: 'Diesel-electric locomotive troubleshooting at General Electric.' },
      { name: 'Process Control ES', year: '1990s', desc: 'Real-time monitoring and optimization of manufacturing processes.' },
    ],
    impact: [
      'Reduced equipment downtime by 50%',
      'Saved millions in maintenance costs',
      'Preserved expert knowledge of retiring specialists',
      'Enabled predictive maintenance scheduling',
    ],
    challenges: ['Complex interactions between components', 'Need for real-time response', 'Integration with existing control systems'],
  },
  {
    id: 'agriculture',
    title: 'Agriculture & Environment',
    icon: '🌾',
    color: '#22c55e',
    image: '🌱',
    summary: 'Agricultural expert systems assist farmers in crop management, pest control, and resource optimization.',
    overview: 'Expert systems in agriculture help encode the knowledge of experienced agronomists into accessible tools for farmers. These systems can diagnose plant diseases, recommend optimal planting schedules, and manage irrigation based on soil and weather conditions.',
    systems: [
      { name: 'PLANT/ds', year: '1983', desc: 'Soybean disease diagnosis system at the University of Illinois.' },
      { name: 'COMAX', year: '1986', desc: 'Cotton crop management and advisory system.' },
      { name: 'GrapeES', year: '1990s', desc: 'Expert system for grape vineyard management and disease control.' },
    ],
    impact: [
      'Improved crop yields by 15-25%',
      'Reduced pesticide usage through targeted treatment',
      'Made expert agricultural advice accessible to small farmers',
      'Supported sustainable farming practices',
    ],
    challenges: ['Variability in local conditions', 'Need for regular knowledge base updates', 'Limited internet access in rural areas'],
  },
]

export default function CaseStudy() {
  const [activeCaseId, setActiveCaseId] = useState(null)

  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h1 className="section-title gradient-text mb-4">🔬 Case Studies</h1>
          <p className="section-subtitle mx-auto">
            Real-world applications of expert systems across industries
          </p>
        </AnimatedSection>

        {/* Case Study Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {caseStudies.map((cs, i) => (
            <AnimatedSection key={cs.id} variant={i % 2 === 0 ? 'slideLeft' : 'slideRight'} delay={i * 0.1}>
              <div className="flip-card cursor-pointer" onClick={() => setActiveCaseId(activeCaseId === cs.id ? null : cs.id)}>
                <div className="flip-card-inner">
                  {/* Front */}
                  <div className="flip-card-front glass-card p-8 flex flex-col items-center justify-center text-center"
                    style={{ borderColor: `${cs.color}30` }}>
                    <div className="text-5xl mb-4">{cs.image}</div>
                    <div className="text-4xl mb-3">{cs.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{cs.title}</h3>
                    <p className="text-sm text-white/40">{cs.summary}</p>
                    <div className="mt-4 text-xs text-cyan-400/60">Hover to see details →</div>
                  </div>
                  {/* Back */}
                  <div className="flip-card-back glass-card p-6 flex flex-col justify-center"
                    style={{ borderColor: `${cs.color}30` }}>
                    <h3 className="text-lg font-bold mb-3" style={{ color: cs.color }}>{cs.title}</h3>
                    <div className="space-y-2 mb-3">
                      {cs.systems.map((sys, j) => (
                        <div key={j} className="text-xs text-white/50">
                          <span className="text-white/70 font-semibold">{sys.name}</span> ({sys.year}) — {sys.desc}
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-cyan-400/60">Click for full details</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Expanded Detail */}
        <AnimatePresence>
          {activeCaseId && (() => {
            const cs = caseStudies.find(c => c.id === activeCaseId)
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl">{cs.icon}</span>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{cs.title}</h2>
                      <p className="text-white/40 text-sm">Detailed Case Study</p>
                    </div>
                    <button onClick={() => setActiveCaseId(null)} className="ml-auto text-white/30 hover:text-white/60 text-xl">✕</button>
                  </div>

                  <p className="text-white/60 leading-relaxed mb-6">{cs.overview}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-green-400 mb-3">✅ Impact</h4>
                      <div className="space-y-2">
                        {cs.impact.map((imp, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-2 text-sm text-white/50"
                          >
                            <span className="text-green-400 mt-0.5">●</span>
                            {imp}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-yellow-400 mb-3">⚠️ Challenges</h4>
                      <div className="space-y-2">
                        {cs.challenges.map((ch, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-2 text-sm text-white/50"
                          >
                            <span className="text-yellow-400 mt-0.5">●</span>
                            {ch}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/5">
                    <h4 className="text-sm font-semibold text-cyan-400 mb-3">Notable Systems</h4>
                    <div className="grid md:grid-cols-3 gap-3">
                      {cs.systems.map((sys, i) => (
                        <div key={i} className="bg-black/20 rounded-lg p-3 border border-white/5">
                          <span className="text-white/80 font-semibold text-sm">{sys.name}</span>
                          <span className="text-white/30 text-xs ml-2">({sys.year})</span>
                          <p className="text-xs text-white/40 mt-1">{sys.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })()}
        </AnimatePresence>
      </div>
    </div>
  )
}
