import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts'
import AnimatedSection from '../components/AnimatedSection'
import GlassCard from '../components/GlassCard'

const accuracyData = [
  { name: 'MYCIN', accuracy: 65, domain: 'Medical', year: 1976 },
  { name: 'DENDRAL', accuracy: 85, domain: 'Chemistry', year: 1965 },
  { name: 'XCON', accuracy: 95, domain: 'Manufacturing', year: 1980 },
  { name: 'PROSPECTOR', accuracy: 78, domain: 'Geology', year: 1978 },
  { name: 'CADUCEUS', accuracy: 72, domain: 'Medical', year: 1984 },
  { name: 'R1', accuracy: 90, domain: 'Computing', year: 1982 },
]

const complexityData = [
  { rules: '10', time: 5, memory: 10 },
  { rules: '50', time: 15, memory: 25 },
  { rules: '100', time: 35, memory: 45 },
  { rules: '500', time: 120, memory: 80 },
  { rules: '1000', time: 350, memory: 150 },
  { rules: '5000', time: 1200, memory: 400 },
]

const componentData = [
  { name: 'Knowledge Base', value: 35 },
  { name: 'Inference Engine', value: 25 },
  { name: 'User Interface', value: 15 },
  { name: 'Explanation', value: 15 },
  { name: 'Acquisition', value: 10 },
]

const comparisonData = [
  { subject: 'Accuracy', expertSystem: 75, human: 85, ml: 90 },
  { subject: 'Explainability', expertSystem: 95, human: 70, ml: 30 },
  { subject: 'Speed', expertSystem: 90, human: 40, ml: 95 },
  { subject: 'Adaptability', expertSystem: 30, human: 90, ml: 80 },
  { subject: 'Cost', expertSystem: 60, human: 30, ml: 50 },
  { subject: 'Consistency', expertSystem: 95, human: 60, ml: 85 },
]

const COLORS = ['#00f0ff', '#a855f7', '#ec4899', '#22c55e', '#f59e0b', '#3b82f6']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null
  return (
    <div className="glass p-3 text-sm">
      <p className="text-white font-semibold mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="text-xs">
          {p.name}: {p.value}{typeof p.value === 'number' && p.value <= 100 ? '%' : ''}
        </p>
      ))}
    </div>
  )
}

const charts = [
  { id: 'accuracy', label: '📊 Accuracy Comparison', icon: '📊' },
  { id: 'complexity', label: '📈 Rule Complexity', icon: '📈' },
  { id: 'components', label: '🥧 Component Distribution', icon: '🥧' },
  { id: 'comparison', label: '🎯 ES vs Human vs ML', icon: '🎯' },
]

export default function Charts() {
  const [activeChart, setActiveChart] = useState('accuracy')

  return (
    <div className="relative z-10 min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h1 className="section-title gradient-text mb-4">📈 Charts & Visualization</h1>
          <p className="section-subtitle mx-auto">
            Explore expert system data through interactive, animated visualizations
          </p>
        </AnimatedSection>

        {/* Chart selector */}
        <AnimatedSection delay={0.1} className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {charts.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveChart(c.id)}
                className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeChart === c.id
                    ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/10'
                    : 'bg-white/3 border border-white/8 text-white/50 hover:text-white/70'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <motion.div
          key={activeChart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Accuracy Bar Chart */}
          {activeChart === 'accuracy' && (
            <GlassCard className="p-8">
              <h3 className="text-lg font-bold text-white mb-2">Expert System Accuracy Comparison</h3>
              <p className="text-sm text-white/40 mb-6">Historical accuracy rates of famous expert systems</p>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={accuracyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="accuracy" name="Accuracy (%)" radius={[8, 8, 0, 0]} animationDuration={1500}>
                    {accuracyData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
                {accuracyData.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-white/40">
                    <span className="w-3 h-3 rounded" style={{ background: COLORS[i] }} />
                    {d.name} — {d.domain} ({d.year})
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Complexity Line Chart */}
          {activeChart === 'complexity' && (
            <GlassCard className="p-8">
              <h3 className="text-lg font-bold text-white mb-2">Rule Complexity vs Performance</h3>
              <p className="text-sm text-white/40 mb-6">How processing time and memory scale with the number of rules</p>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={complexityData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="rules" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} label={{ value: 'Number of Rules', position: 'insideBottom', offset: -5, fill: 'rgba(255,255,255,0.3)' }} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.5)' }} />
                  <Line type="monotone" dataKey="time" name="Processing Time (ms)" stroke="#00f0ff" strokeWidth={3} dot={{ fill: '#00f0ff', r: 5 }} animationDuration={2000} />
                  <Line type="monotone" dataKey="memory" name="Memory (MB)" stroke="#a855f7" strokeWidth={3} dot={{ fill: '#a855f7', r: 5 }} animationDuration={2000} />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>
          )}

          {/* Component Pie Chart */}
          {activeChart === 'components' && (
            <GlassCard className="p-8">
              <h3 className="text-lg font-bold text-white mb-2">Expert System Component Distribution</h3>
              <p className="text-sm text-white/40 mb-6">Relative importance and resource allocation across components</p>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={componentData}
                      cx="50%"
                      cy="50%"
                      outerRadius={150}
                      innerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                      animationDuration={1500}
                      label={({ name, value }) => `${name} ${value}%`}
                      labelLine={{ stroke: 'rgba(255,255,255,0.2)' }}
                    >
                      {componentData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i]} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          )}

          {/* Radar Chart - Comparison */}
          {activeChart === 'comparison' && (
            <GlassCard className="p-8">
              <h3 className="text-lg font-bold text-white mb-2">Expert Systems vs Humans vs Machine Learning</h3>
              <p className="text-sm text-white/40 mb-6">Multi-dimensional comparison across key performance metrics</p>
              <ResponsiveContainer width="100%" height={450}>
                <RadarChart data={comparisonData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.3)' }} />
                  <Radar name="Expert System" dataKey="expertSystem" stroke="#00f0ff" fill="#00f0ff" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="Human Expert" dataKey="human" stroke="#a855f7" fill="#a855f7" fillOpacity={0.1} strokeWidth={2} />
                  <Radar name="Machine Learning" dataKey="ml" stroke="#ec4899" fill="#ec4899" fillOpacity={0.1} strokeWidth={2} />
                  <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                {[
                  { label: 'Expert System', color: '#00f0ff', desc: 'Consistent, transparent, domain-specific' },
                  { label: 'Human Expert', color: '#a855f7', desc: 'Adaptive, creative, context-aware' },
                  { label: 'Machine Learning', color: '#ec4899', desc: 'Fast, scalable, data-driven' },
                ].map((item, i) => (
                  <div key={i} className="bg-black/20 rounded-lg p-3 border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                      <span className="text-sm font-semibold text-white/70">{item.label}</span>
                    </div>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </motion.div>
      </div>
    </div>
  )
}
