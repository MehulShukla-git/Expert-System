import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import LoadingScreen from './components/LoadingScreen'
import Home from './pages/Home'
import Theory from './pages/Theory'
import Diagrams from './pages/Diagrams'
import Games from './pages/Games'
import Simulation from './pages/Simulation'
import Charts from './pages/Charts'
import CaseStudy from './pages/CaseStudy'
import About from './pages/About'

const tabs = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'theory', label: 'Theory', icon: '📚' },
  { id: 'diagrams', label: 'Diagrams', icon: '📊' },
  { id: 'games', label: 'Games', icon: '🎮' },
  { id: 'simulation', label: 'Simulation', icon: '⚡' },
  { id: 'charts', label: 'Charts', icon: '📈' },
  { id: 'casestudy', label: 'Case Study', icon: '🔬' },
  { id: 'about', label: 'About', icon: '👤' },
]

const pageComponents = {
  home: Home,
  theory: Theory,
  diagrams: Diagrams,
  games: Games,
  simulation: Simulation,
  charts: Charts,
  casestudy: CaseStudy,
  about: About,
}

const pageVariants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -20, scale: 0.98, transition: { duration: 0.3 } },
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <LoadingScreen />

  const ActivePage = pageComponents[activeTab]

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      <Navbar tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <ActivePage />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
