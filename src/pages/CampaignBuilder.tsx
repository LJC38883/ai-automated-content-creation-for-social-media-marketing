import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Target, Hash, Image, BarChart3, Copy, RefreshCw } from 'lucide-react'

const CampaignBuilder = () => {
  const [contentInput, setContentInput] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['instagram'])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)

  const platforms = [
    { id: 'instagram', name: 'Instagram', color: 'from-purple-500 to-pink-500' },
    { id: 'tiktok', name: 'TikTok', color: 'from-black to-red-500' },
    { id: 'linkedin', name: 'LinkedIn', color: 'from-blue-600 to-blue-700' },
    { id: 'facebook', name: 'Facebook', color: 'from-blue-500 to-blue-600' },
  ]

  const quickActions = [
    { icon: Sparkles, label: 'Generate Caption', action: 'caption' },
    { icon: Image, label: 'Create Visual', action: 'visual' },
    { icon: Hash, label: 'Optimize Hashtags', action: 'hashtags' },
    { icon: BarChart3, label: 'A/B Test', action: 'ab_test' },
  ]

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Simulate API call
    setTimeout(() => {
      setGeneratedContent({
        captions: [
          {
            platform: 'instagram',
            text: '☕ Meet your new obsession: Caramel Oat Latte ✨ Creamy oat milk meets rich espresso with a golden caramel swirl that\'ll make your taste buds dance. Perfect for those cozy morning moments when you need both comfort and caffeine. What\'s your go-to coffee order? 👇 #BrewAndByte #CaramelOatLatte',
            engagement_score: 78
          }
        ],
        hashtags: ['#CaramelOatLatte', '#BrewAndByte', '#CoffeeLovers', '#OatMilkLatte', '#CafeVibes', '#MorningBoost'],
        visual_prompt: 'A beautifully crafted caramel oat latte in a modern ceramic mug, golden caramel swirl visible on top of creamy foam, warm morning light streaming through a café window'
      })
      setIsGenerating(false)
    }, 2000)
  }

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-orbitron font-black text-4xl mb-2 neon-text">
          Campaign Command Center
        </h1>
        <p className="text-gray-300 font-exo text-lg">
          Generate AI-powered content optimized for your target platforms
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <motion.div
          className="lg:col-span-2 space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Content Input */}
          <div className="cyber-card">
            <h2 className="text-xl font-orbitron font-bold mb-4 text-cyber-cyan">
              Campaign Content
            </h2>
            <textarea
              className="w-full bg-cyber-dark border border-cyber-cyan/30 rounded-lg px-4 py-4 text-white focus:border-cyber-cyan focus:outline-none font-exo resize-none"
              rows={6}
              placeholder="Describe your product, service, or campaign idea..."
              value={contentInput}
              onChange={(e) => setContentInput(e.target.value)}
            />
          </div>

          {/* Platform Selection */}
          <div className="cyber-card">
            <h2 className="text-xl font-orbitron font-bold mb-4 text-cyber-cyan">
              Target Platforms
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {platforms.map((platform) => (
                <motion.button
                  key={platform.id}
                  onClick={() => togglePlatform(platform.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedPlatforms.includes(platform.id)
                      ? 'border-cyber-cyan bg-cyber-cyan/20'
                      : 'border-cyber-cyan/30 hover:border-cyber-cyan/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${platform.color} mx-auto mb-2`} />
                  <span className="font-exo font-medium text-sm">{platform.name}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <motion.button
            onClick={handleGenerate}
            disabled={!contentInput.trim() || isGenerating}
            className="w-full cyber-button text-lg py-4 font-orbitron font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isGenerating ? (
              <div className="flex items-center justify-center space-x-2">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Generating Content...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>Generate Content</span>
              </div>
            )}
          </motion.button>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="cyber-card">
            <h2 className="text-xl font-orbitron font-bold mb-4 text-cyber-cyan">
              Quick Actions
            </h2>
            <div className="space-y-3">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <motion.button
                    key={action.action}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg bg-cyber-dark border border-cyber-cyan/30 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="w-5 h-5 text-cyber-cyan" />
                    <span className="font-exo">{action.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Tips */}
          <div className="cyber-card">
            <h3 className="text-lg font-orbitron font-bold mb-3 text-cyber-green">
              Pro Tips
            </h3>
            <ul className="space-y-2 text-sm font-exo text-gray-300">
              <li>• Be specific about your product/service</li>
              <li>• Include target audience details</li>
              <li>• Mention campaign goals</li>
              <li>• Add brand personality traits</li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Generated Content Preview */}
      {generatedContent && (
        <motion.div
          className="mt-8 cyber-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-orbitron font-bold text-cyber-cyan">
              Generated Content
            </h2>
            <motion.button
              className="flex items-center space-x-2 px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 rounded-lg text-cyber-cyan hover:bg-cyber-cyan/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Copy className="w-4 h-4" />
              <span className="font-exo">Copy All</span>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Caption */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron font-bold text-cyber-green">
                Caption
              </h3>
              <div className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
                <p className="font-exo text-sm leading-relaxed">
                  {generatedContent.captions[0].text}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Instagram</span>
                  <span className="text-xs text-cyber-green">
                    Engagement Score: {generatedContent.captions[0].engagement_score}%
                  </span>
                </div>
              </div>
            </div>

            {/* Hashtags */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron font-bold text-cyber-green">
                Hashtags
              </h3>
              <div className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
                <div className="flex flex-wrap gap-2">
                  {generatedContent.hashtags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-cyber-cyan/20 text-cyber-cyan rounded text-xs font-exo"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Visual Prompt */}
          <div className="mt-6">
            <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-3">
              Visual Prompt
            </h3>
            <div className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
              <p className="font-exo text-sm leading-relaxed text-gray-300">
                {generatedContent.visual_prompt}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default CampaignBuilder
