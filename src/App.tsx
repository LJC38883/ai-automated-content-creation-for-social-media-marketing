import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Onboarding from './pages/Onboarding'
import CampaignBuilder from './pages/CampaignBuilder'
import Results from './pages/Results'
import ProductSpec from './pages/ProductSpec'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cyber-dark text-white overflow-x-hidden">
        {/* Cyberpunk background effects */}
        <div className="fixed inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-cyber-pink/20 via-transparent to-cyber-cyan/20"></div>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-green to-transparent animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-pink to-transparent animate-pulse"></div>
        </div>
        
        <Navbar />
        
        <motion.main 
          className="relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/campaign" element={<CampaignBuilder />} />
            <Route path="/results" element={<Results />} />
            <Route path="/spec" element={<ProductSpec />} />
          </Routes>
        </motion.main>
      </div>
    </Router>
  )
}

export default App
