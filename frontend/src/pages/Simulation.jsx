import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

/* Expert system knowledge base for simulation */
const knowledgeBase = {
  medical: {
    name: 'Medical Diagnosis',
    icon: '🏥',
    rules: [
      { id: 'R1', condition: 'fever AND cough', conclusion: 'Possible respiratory infection', confidence: 0.7 },
      { id: 'R2', condition: 'fever AND cough AND fatigue', conclusion: 'Likely influenza', confidence: 0.85 },
      { id: 'R3', condition: 'fever AND rash', conclusion: 'Possible viral exanthem', confidence: 0.6 },
      { id: 'R4', condition: 'headache AND nausea', conclusion: 'Possible migraine', confidence: 0.65 },
      { id: 'R5', condition: 'fever AND cough AND breathing_difficulty', conclusion: 'Possible pneumonia - seek immediate care', confidence: 0.9 },
      { id: 'R6', condition: 'sore_throat AND fever', conclusion: 'Possible strep throat', confidence: 0.6 },
    ],
    keywords: ['fever', 'cough', 'headache', 'fatigue', 'rash', 'nausea', 'sore_throat', 'breathing_difficulty', 'pain', 'infection'],
  },
  automotive: {
    name: 'Car Troubleshooting',
    icon: '🚗',
    rules: [
      { id: 'R1', condition: 'engine_noise AND vibration', conclusion: 'Check engine mounts and belts', confidence: 0.75 },
      { id: 'R2', condition: 'wont_start AND battery_ok', conclusion: 'Check starter motor and ignition system', confidence: 0.8 },
      { id: 'R3', condition: 'wont_start AND battery_dead', conclusion: 'Replace or recharge battery', confidence: 0.95 },
      { id: 'R4', condition: 'overheating', conclusion: 'Check coolant level and radiator', confidence: 0.85 },
      { id: 'R5', condition: 'smoke AND oil_smell', conclusion: 'Possible oil leak - check gaskets', confidence: 0.7 },
      { id: 'R6', condition: 'brake_noise', conclusion: 'Inspect brake pads and rotors', confidence: 0.8 },
    ],
    keywords: ['engine', 'noise', 'vibration', 'start', 'battery', 'overheating', 'smoke', 'oil', 'brake', 'transmission'],
  },
  tech: {
    name: 'Tech Support',
    icon: '💻',
    rules: [
      { id: 'R1', condition: 'slow_computer AND high_cpu', conclusion: 'Close background processes, check for malware', confidence: 0.8 },
      { id: 'R2', condition: 'no_internet AND wifi_connected', conclusion: 'Restart router, check DNS settings', confidence: 0.75 },
      { id: 'R3', condition: 'blue_screen', conclusion: 'Check for driver updates and run memory diagnostics', confidence: 0.7 },
      { id: 'R4', condition: 'slow_computer AND low_storage', conclusion: 'Free up disk space, uninstall unused programs', confidence: 0.85 },
      { id: 'R5', condition: 'no_sound', conclusion: 'Check audio drivers and output device settings', confidence: 0.8 },
      { id: 'R6', condition: 'printer_not_working', conclusion: 'Reinstall printer driver, check USB/network connection', confidence: 0.75 },
    ],
    keywords: ['slow', 'internet', 'wifi', 'crash', 'blue_screen', 'sound', 'printer', 'storage', 'cpu', 'error'],
  },
}

const sampleProblems = {
  medical: 'I have a fever and persistent cough with fatigue',
  automotive: 'My car won\'t start and the battery seems dead',
  tech: 'My computer is very slow and storage is almost full',
}

export default function Simulation() {
  const [domain, setDomain] = useState('medical')
  const [input, setInput] = useState('')
  const [running, setRunning] = useState(false)
  const [steps, setSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(-1)
  const [conclusion, setConclusion] = useState(null)

  const runSimulation = () => {
    if (!input.trim()) return
    setRunning(true)
    setSteps([])
    setCurrentStep(-1)
    setConclusion(null)

    const kb = knowledgeBase[domain]
    const inputLower = input.toLowerCase()
    const matchedKeywords = kb.keywords.filter(k => inputLower.includes(k.replace('_', ' ')) || inputLower.includes(k))

    const simSteps = [
      { type: 'input', title: 'Parsing Input', detail: `Input: "${input}"`, icon: '📥' },
      { type: 'extract', title: 'Extracting Facts', detail: `Detected keywords: ${matchedKeywords.length > 0 ? matchedKeywords.join(', ') : 'none found'}`, icon: '🔍' },
      { type: 'load', title: 'Loading Knowledge Base', detail: `Domain: ${kb.name} | ${kb.rules.length} rules loaded`, icon: '📚' },
    ]

    // Match rules
    const matchedRules = kb.rules.filter(rule => {
      const conditions = rule.condition.split(' AND ').map(c => c.trim())
      return conditions.some(c => matchedKeywords.some(k => c.includes(k)))
    })

    simSteps.push({
      type: 'match',
      title: 'Pattern Matching',
      detail: `Found ${matchedRules.length} applicable rule(s)`,
      icon: '⚙️',
    })

    if (matchedRules.length > 0) {
      matchedRules.forEach(rule => {
        simSteps.push({
          type: 'rule',
          title: `Evaluating Rule ${rule.id}`,
          detail: `IF ${rule.condition} THEN ${rule.conclusion} (${Math.round(rule.confidence * 100)}% confidence)`,
          icon: '📋',
        })
      })

      const bestRule = matchedRules.sort((a, b) => b.confidence - a.confidence)[0]
      simSteps.push({
        type: 'resolve',
        title: 'Conflict Resolution',
        detail: `Selected ${bestRule.id} (highest confidence: ${Math.round(bestRule.confidence * 100)}%)`,
        icon: '⚖️',
      })
      simSteps.push({
        type: 'conclude',
        title: 'Conclusion',
        detail: bestRule.conclusion,
        icon: '✅',
        confidence: bestRule.confidence,
      })
    } else {
      simSteps.push({
        type: 'noMatch',
        title: 'No Rules Matched',
        detail: 'Unable to derive conclusion. Try rephrasing or provide more details.',
        icon: '❓',
      })
    }

    setSteps(simSteps)

    // Animate steps one by one
    simSteps.forEach((_, i) => {
      setTimeout(() => {
        setCurrentStep(i)
        if (i === simSteps.length - 1) {
          setRunning(false)
          if (matchedRules.length > 0) {
            const best = matchedRules.sort((a, b) => b.confidence - a.confidence)[0]
            setConclusion({ text: best.conclusion, confidence: best.confidence, rule: best.id })
          }
        }
      }, (i + 1) * 800)
    })
  }

  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h1 className="section-title gradient-text mb-4">⚡ Live Simulation</h1>
          <p className="section-subtitle mx-auto">
            Watch the expert system reason through your problem in real-time
          </p>
        </AnimatedSection>

        {/* Domain Selector */}
        <AnimatedSection delay={0.1} className="mb-8">
          <div className="flex justify-center gap-3 mb-6">
            {Object.entries(knowledgeBase).map(([key, val]) => (
              <button
                key={key}
                onClick={() => { setDomain(key); setInput(''); setSteps([]); setConclusion(null); setCurrentStep(-1) }}
                className={`px-5 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                  domain === key
                    ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400'
                    : 'bg-white/3 border border-white/8 text-white/50 hover:text-white/70'
                }`}
              >
                <span>{val.icon}</span>
                {val.name}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Input */}
        <AnimatedSection delay={0.2}>
          <GlassCard className="p-6 mb-8">
            <label className="text-sm font-semibold text-white/60 mb-3 block">
              Describe your problem:
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={sampleProblems[domain]}
              className="w-full bg-black/30 border border-white/10 rounded-xl p-4 text-white/80 placeholder:text-white/20 resize-none h-24 focus:outline-none focus:border-cyan-500/40 transition-colors"
            />
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={runSimulation}
                disabled={running || !input.trim()}
                className="btn-primary disabled:opacity-30"
              >
                {running ? (
                  <span className="flex items-center gap-2">
                    <span className="ai-loading"><span></span><span></span><span></span></span>
                    Processing...
                  </span>
                ) : '⚡ Run Simulation'}
              </button>
              <button
                onClick={() => setInput(sampleProblems[domain])}
                className="text-sm text-cyan-400/60 hover:text-cyan-400 transition-colors"
              >
                Try example →
              </button>
            </div>
          </GlassCard>
        </AnimatedSection>

        {/* Reasoning Steps */}
        {steps.length > 0 && (
          <div className="space-y-2 mb-8">
            <div className="text-sm text-white/40 mb-4">Reasoning Process:</div>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={i <= currentStep ? { opacity: 1, x: 0 } : { opacity: 0.2, x: 0 }}
                transition={{ duration: 0.4 }}
                className={`sim-step ${i < currentStep ? 'completed' : i === currentStep ? 'active' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg">{step.icon}</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white/80">{step.title}</div>
                    <div className="text-xs text-white/40 font-mono mt-1">{step.detail}</div>
                  </div>
                  {i <= currentStep && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-green-400 text-sm"
                    >
                      ✓
                    </motion.span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Conclusion */}
        <AnimatePresence>
          {conclusion && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <GlassCard className="p-8 text-center" glowColor="green">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-white mb-2">System Conclusion</h3>
                <p className="text-lg text-cyan-400 font-semibold mb-4">{conclusion.text}</p>
                <div className="flex items-center justify-center gap-6 text-sm text-white/40">
                  <span>Rule: {conclusion.rule}</span>
                  <span>Confidence: {Math.round(conclusion.confidence * 100)}%</span>
                </div>
                <div className="w-48 mx-auto mt-4 bg-white/5 rounded-full h-2">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-cyan-500 to-green-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${conclusion.confidence * 100}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
