import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Copy, Edit, CheckCircle, BarChart3, Calendar, ExternalLink } from 'lucide-react'
import productSpec from '../data/productSpec.json'

const Results = () => {
  const [selectedVariant, setSelectedVariant] = useState(0)

  // Sample data based on the product spec
  const sampleResults = productSpec.sample_outputs.brew_and_byte_demo

  const variants = [
    ...sampleResults.instagram_captions.map((caption, index) => ({
      id: `instagram-${index}`,
      platform: 'Instagram',
      type: 'Caption',
      content: caption.caption,
      engagement_score: caption.predicted_engagement_score,
      status: index === 0 ? 'approved' : 'pending'
    })),
    ...sampleResults.tiktok_captions.map((caption, index) => ({
      id: `tiktok-${index}`,
      platform: 'TikTok',
      type: 'Caption',
      content: caption.caption,
      engagement_score: caption.predicted_engagement_score,
      status: 'pending'
    }))
  ]

  const exportOptions = [
    { label: 'Export to CSV', icon: Download, action: 'csv' },
    { label: 'Export JSON', icon: Download, action: 'json' },
    { label: 'Send to Scheduler', icon: Calendar, action: 'schedule' },
    { label: 'Copy All Content', icon: Copy, action: 'copy' },
  ]

  const handleExport = (action: string) => {
    console.log(`Exporting as ${action}`)
    // Implementation would go here
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-cyber-green'
    if (score >= 60) return 'text-cyber-yellow'
    return 'text-cyber-pink'
  }

  const getScoreBackground = (score: number) => {
    if (score >= 80) return 'bg-cyber-green/20 border-cyber-green/30'
    if (score >= 60) return 'bg-cyber-yellow/20 border-cyber-yellow/30'
    return 'bg-cyber-pink/20 border-cyber-pink/30'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h1 className="font-orbitron font-black text-4xl mb-2 neon-text">
            Content Arsenal
          </h1>
          <p className="text-gray-300 font-exo text-lg">
            Campaign: {sampleResults.brand} - {sampleResults.product}
          </p>
        </div>

        <div className="flex space-x-3">
          {exportOptions.map((option) => {
            const Icon = option.icon
            return (
              <motion.button
                key={option.action}
                onClick={() => handleExport(option.action)}
                className="flex items-center space-x-2 px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 rounded-lg text-cyber-cyan hover:bg-cyber-cyan/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
                <span className="font-exo text-sm">{option.label}</span>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Variants List */}
        <motion.div
          className="lg:col-span-1 space-y-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-xl font-orbitron font-bold text-cyber-cyan mb-4">
            Content Variants
          </h2>
          
          {variants.map((variant, index) => (
            <motion.div
              key={variant.id}
              onClick={() => setSelectedVariant(index)}
              className={`cyber-card cursor-pointer transition-all ${
                selectedVariant === index 
                  ? 'border-cyber-cyan bg-cyber-cyan/10' 
                  : 'hover:border-cyber-cyan/50'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="font-orbitron font-bold text-sm">
                    Variant {index + 1}
                  </span>
                  {variant.status === 'approved' && (
                    <CheckCircle className="w-4 h-4 text-cyber-green" />
                  )}
                </div>
                <span className="text-xs text-gray-400 font-exo">
                  {variant.platform}
                </span>
              </div>
              
              <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded border text-xs font-exo ${getScoreBackground(variant.engagement_score)}`}>
                <BarChart3 className="w-3 h-3" />
                <span className={getScoreColor(variant.engagement_score)}>
                  {variant.engagement_score}%
                </span>
              </div>
              
              <p className="text-sm text-gray-300 font-exo mt-2 line-clamp-2">
                {variant.content.substring(0, 80)}...
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Selected Variant Details */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          key={selectedVariant}
        >
          <div className="cyber-card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-orbitron font-bold text-cyber-cyan">
                  Variant {selectedVariant + 1}
                </h2>
                <span className="px-3 py-1 bg-cyber-darker rounded-lg text-sm font-exo">
                  {variants[selectedVariant].platform}
                </span>
                <div className={`flex items-center space-x-1 px-3 py-1 rounded border ${getScoreBackground(variants[selectedVariant].engagement_score)}`}>
                  <BarChart3 className="w-4 h-4" />
                  <span className={`font-orbitron font-bold ${getScoreColor(variants[selectedVariant].engagement_score)}`}>
                    {variants[selectedVariant].engagement_score}%
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 rounded-lg text-cyber-cyan hover:bg-cyber-cyan/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Copy className="w-4 h-4" />
                  <span className="font-exo">Copy</span>
                </motion.button>
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 rounded-lg text-cyber-cyan hover:bg-cyber-cyan/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Edit className="w-4 h-4" />
                  <span className="font-exo">Edit</span>
                </motion.button>
                <motion.button
                  className="cyber-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  <span>Approve</span>
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="bg-cyber-dark p-6 rounded-lg border border-cyber-cyan/20 mb-6">
              <p className="font-exo leading-relaxed text-gray-100">
                {variants[selectedVariant].content}
              </p>
            </div>

            {/* Hashtags */}
            <div className="mb-6">
              <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-3">
                Suggested Hashtags
              </h3>
              <div className="flex flex-wrap gap-2">
                {sampleResults.suggested_hashtags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-cyber-cyan/20 text-cyber-cyan rounded-lg text-sm font-exo"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Prompt */}
            <div className="mb-6">
              <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-3">
                Visual Content Prompt
              </h3>
              <div className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
                <p className="font-exo text-sm leading-relaxed text-gray-300">
                  {sampleResults.image_prompt}
                </p>
              </div>
            </div>

            {/* Engagement Prediction Details */}
            <div>
              <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-3">
                Engagement Prediction Factors
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {sampleResults.engagement_prediction_features.map((feature, index) => (
                  <div key={index} className="bg-cyber-dark p-3 rounded-lg border border-cyber-cyan/20">
                    <p className="text-xs font-exo text-gray-300">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scheduler Recommendations */}
      <motion.div
        className="mt-8 cyber-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h2 className="text-xl font-orbitron font-bold text-cyber-cyan mb-4">
          Optimal Posting Schedule
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(productSpec.scheduler_heuristic).map(([platform, data]) => (
            <div key={platform} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
              <h3 className="font-orbitron font-bold text-cyber-green mb-2 capitalize">
                {platform}
              </h3>
              <div className="space-y-2">
                {data.optimal_times.map((time, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-exo">{time}</span>
                    <ExternalLink className="w-3 h-3 text-cyber-cyan" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 font-exo mt-2">
                {data.reasoning}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Results
