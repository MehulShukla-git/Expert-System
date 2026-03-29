import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

/* ================ ARCHITECTURE DIAGRAM ================ */
const archNodes = [
  { id: 'user', label: 'User', icon: '👤', x: 50, y: 10, color: '#3b82f6',
    desc: 'The person who interacts with the expert system to get advice or solutions.' },
  { id: 'ui', label: 'User Interface', icon: '🖥️', x: 50, y: 28, color: '#00f0ff',
    desc: 'The communication layer that lets users input queries and receive results in an understandable format.' },
  { id: 'ie', label: 'Inference Engine', icon: '⚙️', x: 50, y: 50, color: '#a855f7',
    desc: 'The brain of the system — applies logical rules to facts to derive conclusions using forward/backward chaining.' },
  { id: 'kb', label: 'Knowledge Base', icon: '📚', x: 20, y: 70, color: '#22c55e',
    desc: 'Stores domain knowledge as IF-THEN rules, facts, and heuristics gathered from human experts.' },
  { id: 'wm', label: 'Working Memory', icon: '💾', x: 80, y: 70, color: '#f59e0b',
    desc: 'Temporary storage that holds the current state of problem-solving, including input data and intermediate results.' },
  { id: 'ef', label: 'Explanation Facility', icon: '💡', x: 15, y: 45, color: '#ec4899',
    desc: 'Provides transparency by explaining HOW and WHY the system reached its conclusions.' },
  { id: 'ka', label: 'Knowledge Acquisition', icon: '📝', x: 85, y: 45, color: '#06b6d4',
    desc: 'The process and tools used to capture, encode, and update expert knowledge in the system.' },
]

const archConnections = [
  { from: 'user', to: 'ui', label: 'Queries' },
  { from: 'ui', to: 'ie', label: 'Parsed Input' },
  { from: 'ie', to: 'kb', label: 'Rule Lookup' },
  { from: 'ie', to: 'wm', label: 'State Update' },
  { from: 'ie', to: 'ef', label: 'Reasoning Trace' },
  { from: 'ka', to: 'kb', label: 'New Rules' },
  { from: 'ef', to: 'ui', label: 'Explanations' },
]

/* ================ RULE FLOW ================ */
const ruleFlowSteps = [
  { id: 1, title: 'Input Facts', icon: '📥', color: '#00f0ff',
    desc: 'User provides initial data (symptoms, conditions, observations)',
    example: 'FACT: temperature = high, FACT: cough = true' },
  { id: 2, title: 'Match Rules', icon: '🔍', color: '#a855f7',
    desc: 'Engine scans all rules to find those whose conditions match current facts',
    example: 'IF temperature=high AND cough=true THEN flu=possible' },
  { id: 3, title: 'Conflict Set', icon: '⚖️', color: '#ec4899',
    desc: 'Multiple rules may match — system builds a conflict set of applicable rules',
    example: 'Rule 1: flu, Rule 5: cold, Rule 12: covid' },
  { id: 4, title: 'Select Rule', icon: '🎯', color: '#f59e0b',
    desc: 'Conflict resolution strategy picks the best rule (priority, specificity, recency)',
    example: 'Selected: Rule 12 (most specific, highest priority)' },
  { id: 5, title: 'Fire Rule', icon: '⚡', color: '#22c55e',
    desc: 'Execute the selected rule — add conclusions to working memory',
    example: 'ADD FACT: diagnosis = probable-covid' },
  { id: 6, title: 'Check Goal', icon: '✅', color: '#3b82f6',
    desc: 'Check if the goal is met or if more cycles are needed',
    example: 'Goal reached: diagnosis determined → Output result' },
]

function ArchitectureDiagram() {
  const [activeNode, setActiveNode] = useState(null)
  const [hoveredConn, setHoveredConn] = useState(null)

  const getNodePos = (id) => {
    const node = archNodes.find(n => n.id === id)
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 }
  }

  return (
    <div className="relative">
      {/* SVG Connections */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 85" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="rgba(0, 240, 255, 0.5)" />
          </marker>
        </defs>
        {archConnections.map((conn, i) => {
          const from = getNodePos(conn.from)
          const to = getNodePos(conn.to)
          const isHovered = hoveredConn === i
          return (
            <g key={i} onMouseEnter={() => setHoveredConn(i)} onMouseLeave={() => setHoveredConn(null)}>
              <line
                x1={from.x} y1={from.y + 5}
                x2={to.x} y2={to.y}
                stroke={isHovered ? '#00f0ff' : 'rgba(0, 240, 255, 0.2)'}
                strokeWidth={isHovered ? 0.5 : 0.3}
                markerEnd="url(#arrowhead)"
                className="transition-all duration-300"
              />
              {isHovered && (
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2 + 2}
                  fill="#00f0ff"
                  fontSize="2.5"
                  textAnchor="middle"
                  className="font-mono"
                >
                  {conn.label}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Nodes */}
      <div className="relative" style={{ minHeight: '500px' }}>
        {archNodes.map((node) => (
          <motion.div
            key={node.id}
            className={`absolute cursor-pointer diagram-node text-center ${activeNode === node.id ? 'active' : ''}`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: 'translate(-50%, -50%)',
              minWidth: '120px',
            }}
            onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-2xl mb-1">{node.icon}</div>
            <div className="text-xs font-semibold text-white/80">{node.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Active node detail */}
      <AnimatePresence>
        {activeNode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-4"
          >
            <GlassCard className="p-6">
              {(() => {
                const node = archNodes.find(n => n.id === activeNode)
                return (
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{node.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{node.label}</h3>
                      <p className="text-white/50 leading-relaxed">{node.desc}</p>
                    </div>
                  </div>
                )
              })()}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function RuleFlowDiagram() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <div>
      {/* Flow Steps */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {ruleFlowSteps.map((step, i) => (
          <motion.div
            key={step.id}
            className={`diagram-node text-center cursor-pointer ${activeStep === i ? 'active' : ''}`}
            onClick={() => setActiveStep(i)}
            whileHover={{ scale: 1.05, y: -4 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="text-3xl mb-2">{step.icon}</div>
            <div className="text-sm font-semibold text-white/80 mb-1">{step.title}</div>
            <div className="text-xs text-white/40">Step {step.id}</div>

            {/* Arrow indicator */}
            {i < ruleFlowSteps.length - 1 && (
              <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 text-cyan-500/40">
                →
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Active step detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <GlassCard className="p-6" glowColor={['cyan', 'purple', 'pink', 'cyan', 'green', 'cyan'][activeStep]}>
            <div className="flex items-start gap-4">
              <div className="text-4xl">{ruleFlowSteps[activeStep].icon}</div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">
                  Step {ruleFlowSteps[activeStep].id}: {ruleFlowSteps[activeStep].title}
                </h3>
                <p className="text-white/50 leading-relaxed mb-4">{ruleFlowSteps[activeStep].desc}</p>
                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                  <div className="text-xs text-cyan-400/60 font-mono mb-1">Example:</div>
                  <div className="text-sm text-cyan-400/80 font-mono">{ruleFlowSteps[activeStep].example}</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function Diagrams() {
  const [activeDiagram, setActiveDiagram] = useState('architecture')

  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h1 className="section-title gradient-text mb-4">Interactive Diagrams</h1>
          <p className="section-subtitle mx-auto">
            Explore the architecture and rule-based flow of expert systems through interactive visualizations
          </p>
        </AnimatedSection>

        {/* Diagram selector */}
        <AnimatedSection delay={0.1} className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveDiagram('architecture')}
            className={`px-6 py-3 rounded-xl text-sm font-medium transition-all ${
              activeDiagram === 'architecture'
                ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400'
                : 'bg-white/3 border border-white/8 text-white/50 hover:text-white/70'
            }`}
          >
            🏗️ Architecture Diagram
          </button>
          <button
            onClick={() => setActiveDiagram('ruleflow')}
            className={`px-6 py-3 rounded-xl text-sm font-medium transition-all ${
              activeDiagram === 'ruleflow'
                ? 'bg-purple-500/15 border border-purple-500/40 text-purple-400'
                : 'bg-white/3 border border-white/8 text-white/50 hover:text-white/70'
            }`}
          >
            🔄 Rule-Based Flow
          </button>
        </AnimatedSection>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDiagram}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeDiagram === 'architecture' ? <ArchitectureDiagram /> : <RuleFlowDiagram />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
