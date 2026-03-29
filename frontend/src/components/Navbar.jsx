import { motion } from 'framer-motion'

export default function Navbar({ tabs, activeTab, setActiveTab }) {
  return (
    <nav className="tab-nav flex items-center gap-1 overflow-x-auto">
      <div className="flex items-center gap-2 mr-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-sm font-bold">
          ES
        </div>
        <span className="text-sm font-semibold text-white/80 hidden sm:block">Expert System</span>
      </div>
      <div className="flex items-center gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-item flex items-center gap-1.5 ${activeTab === tab.id ? 'active' : ''}`}
          >
            <span className="text-sm">{tab.icon}</span>
            <span className="hidden md:inline">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute inset-0 rounded-lg bg-cyan-500/10"
                style={{ zIndex: -1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
