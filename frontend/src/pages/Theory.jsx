import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

const sections = [
  {
    id: 'definition',
    title: 'Definition',
    icon: '📖',
    content: `An Expert System (ES) is a computer program designed to emulate the decision-making abilities of a human expert in a specific domain. It uses artificial intelligence techniques to solve complex problems by reasoning through bodies of knowledge, represented mainly as IF-THEN rules.

Expert systems are one of the earliest and most successful applications of Artificial Intelligence. They bridge the gap between human expertise and computational power, enabling organizations to capture, preserve, and distribute specialized knowledge.`,
    facts: [
      'First expert system DENDRAL was developed in 1965 at Stanford',
      'MYCIN (1972) could diagnose bacterial infections',
      'Expert systems form the foundation of modern AI decision support',
    ],
  },
  {
    id: 'components',
    title: 'Components',
    icon: '⚙️',
    content: '',
    components: [
      {
        name: 'Knowledge Base',
        icon: '📚',
        color: 'cyan',
        desc: 'The knowledge base is the core of an expert system. It stores domain-specific knowledge in the form of facts, rules, and heuristics. This knowledge is typically acquired from human experts through a process called knowledge engineering.',
        details: ['Contains IF-THEN rules', 'Stores domain facts', 'Includes heuristic knowledge', 'Updated by knowledge engineers'],
      },
      {
        name: 'Inference Engine',
        icon: '🔄',
        color: 'purple',
        desc: 'The inference engine is the reasoning mechanism that applies logical rules to the knowledge base to derive new conclusions. It uses techniques like forward chaining (data-driven) and backward chaining (goal-driven).',
        details: ['Forward chaining (data → conclusion)', 'Backward chaining (goal → data)', 'Conflict resolution strategies', 'Pattern matching algorithms'],
      },
      {
        name: 'User Interface',
        icon: '🖥️',
        color: 'pink',
        desc: 'The user interface facilitates communication between the user and the expert system. It allows users to input queries, receive recommendations, and understand the reasoning process.',
        details: ['Query input mechanism', 'Result presentation', 'Interactive dialogue', 'Visualization of reasoning'],
      },
      {
        name: 'Explanation Facility',
        icon: '💡',
        color: 'green',
        desc: 'The explanation facility provides transparency by explaining how and why the system reached a particular conclusion. This builds user trust and helps validate the system\'s reasoning.',
        details: ['HOW explanations (reasoning trace)', 'WHY explanations (justification)', 'Rule chain visualization', 'Confidence level reporting'],
      },
      {
        name: 'Knowledge Acquisition',
        icon: '📝',
        color: 'cyan',
        desc: 'Knowledge acquisition is the process of extracting and encoding expert knowledge into the system. This is often the most challenging aspect of building an expert system.',
        details: ['Expert interviews', 'Document analysis', 'Machine learning integration', 'Automated knowledge extraction'],
      },
    ],
  },
  {
    id: 'working',
    title: 'Working',
    icon: '🔄',
    content: '',
    steps: [
      {
        title: 'Problem Input',
        desc: 'The user describes their problem or provides symptoms/data through the user interface. The system parses this input into a working memory.',
        icon: '📥',
        color: '#00f0ff',
      },
      {
        title: 'Pattern Matching',
        desc: 'The inference engine compares the input data against the IF conditions (antecedents) of rules in the knowledge base to find applicable rules.',
        icon: '🔍',
        color: '#a855f7',
      },
      {
        title: 'Conflict Resolution',
        desc: 'When multiple rules are applicable, the system uses conflict resolution strategies (e.g., specificity, priority, recency) to select the best rule to fire.',
        icon: '⚖️',
        color: '#ec4899',
      },
      {
        title: 'Rule Execution',
        desc: 'The selected rule is fired, executing its THEN clause (consequent). This may add new facts, modify existing ones, or trigger additional rules.',
        icon: '⚡',
        color: '#22c55e',
      },
      {
        title: 'Iteration',
        desc: 'The cycle repeats — matching, resolving, and executing — until a conclusion is reached or no more rules can be applied.',
        icon: '🔄',
        color: '#f59e0b',
      },
      {
        title: 'Output & Explanation',
        desc: 'The system presents the final conclusion along with an explanation of the reasoning chain — which rules were applied and why.',
        icon: '📤',
        color: '#3b82f6',
      },
    ],
  },
  {
    id: 'types',
    title: 'Types',
    icon: '📋',
    content: '',
    types: [
      { name: 'Rule-Based Systems', desc: 'Use IF-THEN rules for decision making. Most common type.', example: 'MYCIN for medical diagnosis' },
      { name: 'Frame-Based Systems', desc: 'Organize knowledge in frames (structured records with slots).', example: 'CYC knowledge base' },
      { name: 'Fuzzy Expert Systems', desc: 'Handle uncertainty using fuzzy logic and approximate reasoning.', example: 'Temperature control systems' },
      { name: 'Neural Expert Systems', desc: 'Combine neural networks with expert system techniques.', example: 'Pattern recognition in medical imaging' },
      { name: 'Hybrid Systems', desc: 'Combine multiple AI techniques for more robust reasoning.', example: 'Modern diagnostic systems' },
    ],
  },
  {
    id: 'advantages',
    title: 'Pros & Cons',
    icon: '⚖️',
    content: '',
    pros: [
      'Consistent and reliable decision-making',
      'Available 24/7 without fatigue',
      'Can preserve expert knowledge permanently',
      'Handles complex problems systematically',
      'Provides explanations for decisions',
      'Can train new professionals',
    ],
    cons: [
      'Limited to specific domain knowledge',
      'Cannot learn from experience (traditional)',
      'Knowledge acquisition is expensive',
      'Cannot handle creative or novel problems',
      'Maintenance can be complex',
      'May not handle uncertainty well',
    ],
  },
]

export default function Theory() {
  const [activeSection, setActiveSection] = useState('definition')
  const [expandedComponent, setExpandedComponent] = useState(null)
  const [activeStep, setActiveStep] = useState(0)

  const currentSection = sections.find(s => s.id === activeSection)

  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <h1 className="section-title gradient-text mb-4">Theory of Expert Systems</h1>
          <p className="section-subtitle mx-auto">
            Deep dive into the concepts, components, and mechanisms behind expert systems
          </p>
        </AnimatedSection>

        {/* Section tabs */}
        <AnimatedSection delay={0.1} className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeSection === s.id
                    ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/10'
                    : 'bg-white/3 border border-white/8 text-white/50 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                <span>{s.icon}</span>
                {s.title}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Definition Section */}
            {activeSection === 'definition' && (
              <div className="max-w-4xl mx-auto">
                <GlassCard className="p-8 md:p-12 mb-8">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="text-3xl">📖</span>
                    What is an Expert System?
                  </h2>
                  {currentSection.content.split('\n\n').map((para, i) => (
                    <p key={i} className="text-white/60 leading-relaxed mb-4 text-lg">{para}</p>
                  ))}
                </GlassCard>
                <div className="grid md:grid-cols-3 gap-4">
                  {currentSection.facts.map((fact, i) => (
                    <GlassCard key={i} className="p-6" glowColor={['cyan', 'purple', 'pink'][i]}>
                      <div className="text-2xl mb-3">💡</div>
                      <p className="text-white/70 text-sm">{fact}</p>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Components Section */}
            {activeSection === 'components' && (
              <div className="max-w-5xl mx-auto">
                <div className="grid gap-6">
                  {currentSection.components.map((comp, i) => (
                    <GlassCard key={i} className="p-6 cursor-pointer" glowColor={comp.color}>
                      <div
                        onClick={() => setExpandedComponent(expandedComponent === i ? null : i)}
                        className="flex items-start gap-4"
                      >
                        <div className="text-3xl flex-shrink-0">{comp.icon}</div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-white mb-2 flex items-center justify-between">
                            {comp.name}
                            <motion.span
                              animate={{ rotate: expandedComponent === i ? 180 : 0 }}
                              className="text-white/30 text-sm"
                            >
                              ▼
                            </motion.span>
                          </h3>
                          <p className="text-white/50 leading-relaxed">{comp.desc}</p>
                          <AnimatePresence>
                            {expandedComponent === i && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                                  {comp.details.map((d, j) => (
                                    <div key={j} className="flex items-center gap-2 text-sm text-cyan-400/80">
                                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                                      {d}
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Working Section */}
            {activeSection === 'working' && (
              <div className="max-w-4xl mx-auto">
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-purple-500/30 to-pink-500/30" />

                  {currentSection.steps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className={`relative flex items-start gap-6 mb-8 cursor-pointer group`}
                      onClick={() => setActiveStep(i)}
                    >
                      {/* Timeline dot */}
                      <div
                        className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 transition-all duration-500 ${
                          activeStep === i
                            ? 'scale-110 shadow-lg'
                            : 'opacity-60 group-hover:opacity-100'
                        }`}
                        style={{
                          background: activeStep === i ? `${step.color}20` : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${activeStep === i ? step.color : 'rgba(255,255,255,0.1)'}`,
                          boxShadow: activeStep === i ? `0 0 30px ${step.color}30` : 'none',
                        }}
                      >
                        {step.icon}
                      </div>

                      <div className="flex-1 pt-2">
                        <h3 className={`text-lg font-bold mb-2 transition-colors ${activeStep === i ? 'text-white' : 'text-white/60'}`}>
                          Step {i + 1}: {step.title}
                        </h3>
                        <AnimatePresence>
                          {activeStep === i && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="text-white/50 leading-relaxed"
                            >
                              {step.desc}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Types Section */}
            {activeSection === 'types' && (
              <div className="max-w-4xl mx-auto grid gap-4">
                {currentSection.types.map((type, i) => (
                  <AnimatedSection key={i} variant="fadeUp" delay={i * 0.1}>
                    <GlassCard className="p-6" glowColor={['cyan', 'purple', 'pink', 'green', 'cyan'][i]}>
                      <h3 className="text-lg font-bold text-white mb-2">{type.name}</h3>
                      <p className="text-white/50 mb-3">{type.desc}</p>
                      <div className="text-sm text-cyan-400/70 flex items-center gap-2">
                        <span className="text-xs">💡</span>
                        Example: {type.example}
                      </div>
                    </GlassCard>
                  </AnimatedSection>
                ))}
              </div>
            )}

            {/* Pros & Cons Section */}
            {activeSection === 'advantages' && (
              <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
                <GlassCard className="p-8" glowColor="green">
                  <h3 className="text-xl font-bold text-green-400 mb-6 flex items-center gap-2">
                    ✅ Advantages
                  </h3>
                  <div className="space-y-3">
                    {currentSection.pros.map((pro, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-white/60"
                      >
                        <span className="text-green-400 mt-1">●</span>
                        {pro}
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
                <GlassCard className="p-8" glowColor="pink">
                  <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                    ⚠️ Limitations
                  </h3>
                  <div className="space-y-3">
                    {currentSection.cons.map((con, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-white/60"
                      >
                        <span className="text-red-400 mt-1">●</span>
                        {con}
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
