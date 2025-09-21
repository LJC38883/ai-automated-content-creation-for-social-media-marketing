import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Brain, Target, TrendingUp, Users, Sparkles } from 'lucide-react'

const Dashboard = () => {
  const stats = [
    { label: 'Content Generated', value: '1,247', icon: Sparkles, color: 'text-cyber-green' },
    { label: 'Avg Engagement', value: '+34%', icon: TrendingUp, color: 'text-cyber-cyan' },
    { label: 'Active Campaigns', value: '8', icon: Target, color: 'text-cyber-pink' },
    { label: 'Brands Managed', value: '3', icon: Users, color: 'text-cyber-yellow' },
  ]

  const quickActions = [
    {
      title: 'Brand Setup',
      description: 'Configure your brand voice and preferences',
      icon: Brain,
      link: '/onboarding',
      color: 'from-cyber-pink to-cyber-cyan'
    },
    {
      title: 'Create Campaign',
      description: 'Generate AI-powered content for your next campaign',
      icon: Target,
      link: '/campaign',
      color: 'from-cyber-cyan to-cyber-green'
    },
    {
      title: 'View Results',
      description: 'Analyze performance and export content',
      icon: TrendingUp,
      link: '/results',
      color: 'from-cyber-green to-cyber-yellow'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-orbitron font-black text-5xl mb-4">
          <span className="glitch-text neon-text" data-text="AI CONTENT CREATOR">
            AI CONTENT CREATOR
          </span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto font-exo">
          Transform your SME into a social media powerhouse with AI that creates 
          platform-optimized content in minutes, not hours.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              className="cyber-card text-center"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
              <div className="text-3xl font-orbitron font-bold mb-1">{stat.value}</div>
              <div className="text-gray-400 font-exo">{stat.label}</div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <Link key={action.title} to={action.link}>
              <motion.div
                className="cyber-card group cursor-pointer h-full"
                whileHover={{ scale: 1.02, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-6 mx-auto group-hover:animate-pulse`}>
                  <Icon className="w-8 h-8 text-cyber-dark" />
                </div>
                <h3 className="text-xl font-orbitron font-bold mb-3 text-center neon-text">
                  {action.title}
                </h3>
                <p className="text-gray-300 text-center font-exo leading-relaxed">
                  {action.description}
                </p>
              </motion.div>
            </Link>
          )
        })}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        className="text-center mt-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Link to="/onboarding">
          <motion.button
            className="cyber-button text-lg px-8 py-4 font-orbitron font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-5 h-5 inline mr-2" />
            Initialize Brand Profile
          </motion.button>
        </Link>
      </motion.div>
    </div>
  )
}

export default Dashboard
