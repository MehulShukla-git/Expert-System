import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

/* ============================================
   GAME 1: RULE BUILDER
   ============================================ */
const ruleConditions = [
  'temperature = high', 'cough = true', 'headache = severe',
  'rash = present', 'fatigue = extreme', 'blood_pressure = low',
  'fever_duration > 3_days', 'age > 60',
]
const ruleConclusions = [
  'diagnosis = flu', 'diagnosis = cold', 'diagnosis = covid',
  'diagnosis = allergy', 'risk_level = high', 'recommend = rest',
  'recommend = hospital', 'prescribe = antibiotics',
]

function RuleBuilder() {
  const [rules, setRules] = useState([])
  const [selectedConds, setSelectedConds] = useState([])
  const [selectedConc, setSelectedConc] = useState('')
  const [testResult, setTestResult] = useState(null)

  const addRule = () => {
    if (selectedConds.length === 0 || !selectedConc) return
    setRules([...rules, { conditions: [...selectedConds], conclusion: selectedConc, id: Date.now() }])
    setSelectedConds([])
    setSelectedConc('')
  }

  const toggleCond = (c) => {
    setSelectedConds(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
  }

  const testRules = () => {
    if (rules.length === 0) {
      setTestResult({ type: 'error', message: 'No rules defined! Create rules first.' })
      return
    }
    const testFacts = ['temperature = high', 'cough = true']
    const fired = rules.filter(r => r.conditions.some(c => testFacts.includes(c)))
    if (fired.length > 0) {
      setTestResult({
        type: 'success',
        message: `🎯 With facts [${testFacts.join(', ')}]:\n${fired.map(r => `Rule fired → ${r.conclusion}`).join('\n')}`,
      })
    } else {
      setTestResult({ type: 'info', message: 'No rules matched the test facts. Try adding rules with "temperature = high" or "cough = true".' })
    }
  }

  return (
    <div className="game-container">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
        🔧 Rule Builder
      </h3>
      <p className="text-white/40 mb-6 text-sm">Create IF-THEN rules and test them against sample data</p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* IF Conditions */}
        <div>
          <div className="text-sm font-semibold text-cyan-400 mb-3">IF (Select conditions):</div>
          <div className="flex flex-wrap gap-2">
            {ruleConditions.map(c => (
              <button
                key={c}
                onClick={() => toggleCond(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedConds.includes(c)
                    ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400'
                    : 'bg-white/3 border border-white/10 text-white/50 hover:border-white/30'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* THEN Conclusion */}
        <div>
          <div className="text-sm font-semibold text-purple-400 mb-3">THEN (Select conclusion):</div>
          <div className="flex flex-wrap gap-2">
            {ruleConclusions.map(c => (
              <button
                key={c}
                onClick={() => setSelectedConc(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedConc === c
                    ? 'bg-purple-500/20 border border-purple-500/50 text-purple-400'
                    : 'bg-white/3 border border-white/10 text-white/50 hover:border-white/30'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <button onClick={addRule} className="btn-neon text-sm px-4 py-2">➕ Add Rule</button>
        <button onClick={testRules} className="btn-primary text-sm px-4 py-2">🧪 Test Rules</button>
      </div>

      {/* Created rules */}
      {rules.length > 0 && (
        <div className="mb-4">
          <div className="text-sm text-white/40 mb-2">Created Rules:</div>
          <div className="space-y-2">
            {rules.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-black/30 rounded-lg p-3 border border-white/5 text-sm font-mono"
              >
                <span className="text-cyan-400">IF</span>{' '}
                <span className="text-white/60">{r.conditions.join(' AND ')}</span>{' '}
                <span className="text-purple-400">THEN</span>{' '}
                <span className="text-green-400">{r.conclusion}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Test result */}
      <AnimatePresence>
        {testResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`p-4 rounded-lg text-sm whitespace-pre-line ${
              testResult.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
              testResult.type === 'error' ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
              'bg-blue-500/10 border border-blue-500/30 text-blue-400'
            }`}
          >
            {testResult.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ============================================
   GAME 2: DIAGNOSIS SIMULATOR
   ============================================ */
const symptoms = [
  { id: 'fever', label: '🌡️ Fever', icon: '🌡️' },
  { id: 'cough', label: '😷 Cough', icon: '😷' },
  { id: 'headache', label: '🤕 Headache', icon: '🤕' },
  { id: 'fatigue', label: '😴 Fatigue', icon: '😴' },
  { id: 'rash', label: '🔴 Rash', icon: '🔴' },
  { id: 'sore_throat', label: '🗣️ Sore Throat', icon: '🗣️' },
  { id: 'body_ache', label: '💪 Body Ache', icon: '💪' },
  { id: 'runny_nose', label: '👃 Runny Nose', icon: '👃' },
  { id: 'shortness_breath', label: '😤 Shortness of Breath', icon: '😤' },
  { id: 'nausea', label: '🤢 Nausea', icon: '🤢' },
]

const diseases = [
  { name: 'Common Flu', symptoms: ['fever', 'cough', 'fatigue', 'body_ache', 'headache'], severity: 'Moderate', treatment: 'Rest, fluids, and over-the-counter medication' },
  { name: 'Common Cold', symptoms: ['runny_nose', 'sore_throat', 'cough', 'headache'], severity: 'Mild', treatment: 'Rest and hydration, symptoms resolve in 7-10 days' },
  { name: 'COVID-19', symptoms: ['fever', 'cough', 'fatigue', 'shortness_breath', 'body_ache'], severity: 'Variable', treatment: 'Isolation, monitoring, medical attention if severe' },
  { name: 'Allergic Reaction', symptoms: ['rash', 'runny_nose', 'headache', 'nausea'], severity: 'Mild-Moderate', treatment: 'Antihistamines and avoiding allergens' },
  { name: 'Strep Throat', symptoms: ['sore_throat', 'fever', 'headache', 'nausea'], severity: 'Moderate', treatment: 'Antibiotics prescribed by a doctor' },
]

function DiagnosisSimulator() {
  const [selected, setSelected] = useState([])
  const [result, setResult] = useState(null)

  const diagnose = () => {
    if (selected.length === 0) { setResult(null); return }
    const scored = diseases.map(d => {
      const matched = d.symptoms.filter(s => selected.includes(s))
      return { ...d, score: matched.length / d.symptoms.length, matchedCount: matched.length, matched }
    }).filter(d => d.matchedCount > 0).sort((a, b) => b.score - a.score)

    setResult(scored)
  }

  const toggleSymptom = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    setResult(null)
  }

  return (
    <div className="game-container">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
        🏥 Diagnosis Simulator
      </h3>
      <p className="text-white/40 mb-6 text-sm">Select symptoms and let the expert system predict possible conditions</p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {symptoms.map(s => (
          <button
            key={s.id}
            onClick={() => toggleSymptom(s.id)}
            className={`p-3 rounded-xl text-center transition-all text-sm ${
              selected.includes(s.id)
                ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/10'
                : 'bg-white/3 border border-white/8 text-white/50 hover:border-white/20'
            }`}
          >
            <div className="text-xl mb-1">{s.icon}</div>
            <div className="text-xs">{s.label.split(' ').slice(1).join(' ')}</div>
          </button>
        ))}
      </div>

      <button onClick={diagnose} className="btn-primary text-sm mb-6">
        🔍 Diagnose ({selected.length} symptoms selected)
      </button>

      <AnimatePresence>
        {result && result.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="text-sm text-white/40 mb-2">Diagnosis Results (by confidence):</div>
            {result.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-black/30 rounded-xl p-4 border border-white/5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white">{d.name}</span>
                  <span className={`score-badge ${d.score > 0.7 ? '!text-red-400 !border-red-400/30' : d.score > 0.4 ? '!text-yellow-400 !border-yellow-400/30' : ''}`}>
                    {Math.round(d.score * 100)}% match
                  </span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2 mb-3">
                  <motion.div
                    className="h-2 rounded-full"
                    style={{ background: d.score > 0.7 ? '#ef4444' : d.score > 0.4 ? '#f59e0b' : '#22c55e' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${d.score * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-white/40">
                  <div><span className="text-white/60">Severity:</span> {d.severity}</div>
                  <div><span className="text-white/60">Matched:</span> {d.matchedCount}/{d.symptoms.length} symptoms</div>
                </div>
                <div className="mt-2 text-xs text-cyan-400/60">💊 {d.treatment}</div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ============================================
   GAME 3: DECISION CHALLENGE
   ============================================ */
const quizQuestions = [
  {
    question: 'What is the primary function of the Inference Engine in an Expert System?',
    options: [
      'Store data in a database',
      'Apply logical rules to derive conclusions',
      'Display results to the user',
      'Connect to the internet',
    ],
    correct: 1,
    explanation: 'The Inference Engine is the reasoning component that applies logical rules from the knowledge base to derive new conclusions through forward or backward chaining.',
  },
  {
    question: 'Which chaining method starts from known facts and works toward a conclusion?',
    options: ['Backward chaining', 'Forward chaining', 'Lateral chaining', 'Recursive chaining'],
    correct: 1,
    explanation: 'Forward chaining is data-driven — it starts with available facts and applies rules to derive new facts until reaching a conclusion.',
  },
  {
    question: 'What was MYCIN used for?',
    options: ['Weather prediction', 'Medical diagnosis of bacterial infections', 'Stock trading', 'Route planning'],
    correct: 1,
    explanation: 'MYCIN was developed at Stanford in the 1970s to diagnose bacterial infections and recommend antibiotics. It achieved about 65% accuracy.',
  },
  {
    question: 'Which component explains HOW and WHY a conclusion was reached?',
    options: ['Knowledge Base', 'User Interface', 'Explanation Facility', 'Working Memory'],
    correct: 2,
    explanation: 'The Explanation Facility provides transparency by explaining the reasoning process — showing which rules were applied and why.',
  },
  {
    question: 'What type of knowledge does a Knowledge Base typically store?',
    options: ['Only numerical data', 'IF-THEN rules and domain facts', 'User passwords', 'Image files'],
    correct: 1,
    explanation: 'The Knowledge Base stores domain-specific knowledge primarily as IF-THEN rules, facts, and heuristics acquired from human experts.',
  },
  {
    question: 'What is a "conflict set" in expert systems?',
    options: ['A set of errors', 'Multiple applicable rules for a given state', 'User complaints', 'Database conflicts'],
    correct: 1,
    explanation: 'When multiple rules match the current facts, they form a conflict set. The system uses resolution strategies to pick the best rule to apply.',
  },
]

function DecisionChallenge() {
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [completed, setCompleted] = useState(false)

  const handleAnswer = (idx) => {
    if (answered !== null) return
    setAnswered(idx)
    setShowExplanation(true)
    if (idx === quizQuestions[currentQ].correct) {
      setScore(s => s + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(c => c + 1)
      setAnswered(null)
      setShowExplanation(false)
    } else {
      setCompleted(true)
    }
  }

  const restart = () => {
    setCurrentQ(0)
    setScore(0)
    setAnswered(null)
    setShowExplanation(false)
    setCompleted(false)
  }

  if (completed) {
    const pct = Math.round((score / quizQuestions.length) * 100)
    return (
      <div className="game-container text-center">
        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-6xl mb-4">
          {pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚'}
        </motion.div>
        <h3 className="text-2xl font-bold gradient-text mb-2">Challenge Complete!</h3>
        <p className="text-white/50 mb-4">You scored {score}/{quizQuestions.length} ({pct}%)</p>
        <div className="text-sm text-white/40 mb-6">
          {pct >= 80 ? 'Excellent! You are an Expert System expert!' :
           pct >= 50 ? 'Good job! Review the theory to improve.' :
           'Keep learning! Visit the Theory tab for more details.'}
        </div>
        <button onClick={restart} className="btn-neon">🔄 Try Again</button>
      </div>
    )
  }

  const q = quizQuestions[currentQ]

  return (
    <div className="game-container">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          🧠 Decision Challenge
        </h3>
        <div className="score-badge">Score: {score}/{quizQuestions.length}</div>
      </div>

      <div className="mb-2 text-xs text-white/30">Question {currentQ + 1} of {quizQuestions.length}</div>
      <div className="w-full bg-white/5 rounded-full h-1.5 mb-6">
        <div className="h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all"
          style={{ width: `${((currentQ + 1) / quizQuestions.length) * 100}%` }} />
      </div>

      <p className="text-lg text-white/80 mb-6 font-medium">{q.question}</p>

      <div className="space-y-3 mb-6">
        {q.options.map((opt, i) => (
          <motion.button
            key={i}
            onClick={() => handleAnswer(i)}
            className={`game-option w-full text-left ${
              answered !== null
                ? i === q.correct ? 'correct' : i === answered ? 'wrong' : 'opacity-50'
                : ''
            }`}
            whileHover={answered === null ? { x: 8 } : {}}
            whileTap={answered === null ? { scale: 0.98 } : {}}
          >
            <span className="text-white/30 mr-3 font-mono text-sm">{String.fromCharCode(65 + i)}.</span>
            {opt}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={`p-4 rounded-xl mb-4 text-sm ${
              answered === q.correct
                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}>
              <div className="font-bold mb-1">{answered === q.correct ? '✅ Correct!' : '❌ Incorrect!'}</div>
              <div className="text-white/50">{q.explanation}</div>
            </div>
            <button onClick={nextQuestion} className="btn-primary text-sm">
              {currentQ < quizQuestions.length - 1 ? 'Next Question →' : 'See Results 🏆'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ============================================
   GAME 4: MATCH THE LOGIC (Drag and Drop)
   ============================================ */
const matchPairs = [
  { rule: 'IF fever AND cough THEN', outcome: 'Possible flu diagnosis' },
  { rule: 'IF credit_score < 500 THEN', outcome: 'Loan application rejected' },
  { rule: 'IF temperature > 100°C THEN', outcome: 'Trigger cooling system' },
  { rule: 'IF speed > limit AND zone = school THEN', outcome: 'Issue speeding violation' },
  { rule: 'IF symptoms_match > 80% THEN', outcome: 'Recommend specialist visit' },
]

function MatchTheLogic() {
  const [matches, setMatches] = useState({})
  const [draggedItem, setDraggedItem] = useState(null)
  const [shuffledOutcomes] = useState(() => {
    return [...matchPairs.map(p => p.outcome)].sort(() => Math.random() - 0.5)
  })
  const [score, setScore] = useState(null)

  const handleDragStart = (outcome) => {
    setDraggedItem(outcome)
  }

  const handleDrop = (ruleIndex) => {
    if (draggedItem) {
      setMatches(prev => ({ ...prev, [ruleIndex]: draggedItem }))
      setDraggedItem(null)
    }
  }

  const checkMatches = () => {
    let correct = 0
    matchPairs.forEach((pair, i) => {
      if (matches[i] === pair.outcome) correct++
    })
    setScore(correct)
  }

  const reset = () => {
    setMatches({})
    setScore(null)
    setDraggedItem(null)
  }

  const availableOutcomes = shuffledOutcomes.filter(o => !Object.values(matches).includes(o))

  return (
    <div className="game-container">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          🔗 Match the Logic
        </h3>
        {score !== null && <div className="score-badge">Score: {score}/{matchPairs.length}</div>}
      </div>
      <p className="text-white/40 mb-6 text-sm">Drag outcomes to match with their corresponding rules</p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Rules (Drop Targets) */}
        <div className="space-y-3">
          <div className="text-sm font-semibold text-cyan-400 mb-2">Rules:</div>
          {matchPairs.map((pair, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex-1 bg-black/30 rounded-lg p-3 border border-white/10 text-sm font-mono text-cyan-400/80">
                {pair.rule}
              </div>
              <div className="text-white/30">→</div>
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(i)}
                className={`drop-zone flex-1 text-sm ${
                  matches[i] ? (score !== null ? (matches[i] === pair.outcome ? 'matched !border-green-500' : '!border-red-500 !border-solid') : 'matched') : ''
                } ${draggedItem ? 'drag-over' : ''}`}
              >
                {matches[i] ? (
                  <span className="text-white/70 text-xs">{matches[i]}</span>
                ) : (
                  <span className="text-white/20 text-xs">Drop outcome here</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Outcomes (Draggable) */}
        <div>
          <div className="text-sm font-semibold text-purple-400 mb-2">Outcomes (drag to match):</div>
          <div className="space-y-2">
            {availableOutcomes.map((outcome, i) => (
              <div
                key={outcome}
                draggable
                onDragStart={() => handleDragStart(outcome)}
                className="drag-item text-sm text-white/70 font-mono"
              >
                {outcome}
              </div>
            ))}
            {availableOutcomes.length === 0 && (
              <div className="text-white/30 text-sm text-center py-4">All outcomes placed!</div>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button onClick={checkMatches} className="btn-primary text-sm" disabled={Object.keys(matches).length < matchPairs.length}>
          ✅ Check Matches
        </button>
        <button onClick={reset} className="btn-neon text-sm">🔄 Reset</button>
      </div>

      <AnimatePresence>
        {score !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-xl text-sm ${
              score === matchPairs.length
                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                : 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400'
            }`}
          >
            {score === matchPairs.length
              ? '🎉 Perfect! All rules matched correctly!'
              : `Got ${score}/${matchPairs.length} correct. Review the incorrect matches and try again!`}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ============================================
   GAMES PAGE CONTAINER
   ============================================ */
const games = [
  { id: 'rulebuilder', label: '🔧 Rule Builder', component: RuleBuilder },
  { id: 'diagnosis', label: '🏥 Diagnosis', component: DiagnosisSimulator },
  { id: 'decision', label: '🧠 Decision Challenge', component: DecisionChallenge },
  { id: 'match', label: '🔗 Match Logic', component: MatchTheLogic },
]

export default function Games() {
  const [activeGame, setActiveGame] = useState('rulebuilder')
  const ActiveGame = games.find(g => g.id === activeGame)?.component || RuleBuilder

  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h1 className="section-title gradient-text mb-4">🎮 Interactive Games</h1>
          <p className="section-subtitle mx-auto">
            Test your knowledge of Expert Systems through fun, interactive mini-games
          </p>
        </AnimatedSection>

        {/* Game Selector */}
        <AnimatedSection delay={0.1} className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {games.map(g => (
              <button
                key={g.id}
                onClick={() => setActiveGame(g.id)}
                className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeGame === g.id
                    ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/10'
                    : 'bg-white/3 border border-white/8 text-white/50 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGame}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <ActiveGame />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
