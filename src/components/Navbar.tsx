import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Brain, Target, BarChart3, FileText } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Zap, label: 'Dashboard' },
    { path: '/onboarding', icon: Brain, label: 'Setup' },
    { path: '/campaign', icon: Target, label: 'Create' },
    { path: '/results', icon: BarChart3, label: 'Results' },
    { path: '/spec', icon: FileText, label: 'Spec' },
  ]

  return (
    <nav className="bg-cyber-darker border-b border-cyber-cyan/30 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              className="w-8 h-8 bg-gradient-to-r from-cyber-pink to-cyber-cyan rounded-lg flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <Zap className="w-5 h-5 text-cyber-dark" />
            </motion.div>
            <span className="font-orbitron font-bold text-xl neon-text">
              AI CONTENT
            </span>
          </Link>

          <div className="flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/50' 
                        : 'text-gray-300 hover:text-cyber-cyan hover:bg-cyber-cyan/10'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-exo font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
