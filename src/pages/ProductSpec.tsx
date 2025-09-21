import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronRight, Target, Users, Zap, BarChart3, Calendar, Code } from 'lucide-react'
import productSpec from '../data/productSpec.json'

const ProductSpec = () => {
  const [expandedSections, setExpandedSections] = useState({
    spec: true,
    onboarding: false,
    prompts: false,
    samples: false,
    ui: false,
    scheduler: false,
    apis: false,
    roadmap: false
  })

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const Section = ({ title, icon: Icon, sectionKey, children }) => (
    <motion.div
      className="cyber-card mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <button
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between p-4 hover:bg-cyber-cyan/5 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <Icon className="w-6 h-6 text-cyber-cyan" />
          <h2 className="text-xl font-orbitron font-bold text-cyber-cyan">{title}</h2>
        </div>
        {expandedSections[sectionKey] ? (
          <ChevronDown className="w-5 h-5 text-cyber-cyan" />
        ) : (
          <ChevronRight className="w-5 h-5 text-cyber-cyan" />
        )}
      </button>
      
      {expandedSections[sectionKey] && (
        <motion.div
          className="px-4 pb-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      )}
    </motion.div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-orbitron font-black text-4xl mb-2 neon-text">
          Product Specification
        </h1>
        <p className="text-gray-300 font-exo text-lg">
          AI-Automated Content Creation for Social Media Marketing MVP
        </p>
      </motion.div>

      {/* Product Spec */}
      <Section title="Product Overview" icon={Target} sectionKey="spec">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-2">Target User</h3>
            <p className="font-exo text-gray-300 leading-relaxed">
              {productSpec.product_spec.target_user}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-2">Core Value Proposition</h3>
            <p className="font-exo text-gray-300 leading-relaxed">
              {productSpec.product_spec.core_value_proposition}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-3">MVP Features</h3>
            <div className="space-y-3">
              {productSpec.product_spec.mvp_features.map((feature, index) => (
                <div key={index} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="w-6 h-6 bg-cyber-cyan text-cyber-dark rounded-full flex items-center justify-center text-sm font-bold">
                      {feature.priority}
                    </span>
                    <h4 className="font-orbitron font-bold text-cyber-cyan">{feature.feature}</h4>
                  </div>
                  <p className="font-exo text-sm text-gray-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-2">Success Metric</h3>
            <p className="font-exo text-gray-300 leading-relaxed bg-cyber-dark p-4 rounded-lg border border-cyber-green/20">
              {productSpec.product_spec.success_metric}
            </p>
          </div>
        </div>
      </Section>

      {/* Onboarding Fields */}
      <Section title="Brand Onboarding Form" icon={Users} sectionKey="onboarding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {productSpec.onboarding_fields.map((field, index) => (
            <div key={index} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
              <h4 className="font-orbitron font-bold text-cyber-cyan mb-2">{field.label}</h4>
              <p className="font-exo text-sm text-gray-300">{field.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Prompt Templates */}
      <Section title="LLM Prompt Templates" icon={Zap} sectionKey="prompts">
        <div className="space-y-6">
          {Object.entries(productSpec.prompt_templates).map(([key, template]) => (
            <div key={key} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
              <h4 className="font-orbitron font-bold text-cyber-green mb-3 capitalize">
                {key.replace(/_/g, ' ')}
              </h4>
              <div className="space-y-3">
                <div>
                  <h5 className="text-sm font-bold text-cyber-cyan mb-1">System Prompt:</h5>
                  <p className="font-exo text-xs text-gray-300 bg-cyber-darker p-2 rounded">
                    {template.system_prompt}
                  </p>
                </div>
                <div>
                  <h5 className="text-sm font-bold text-cyber-cyan mb-1">User Prompt:</h5>
                  <pre className="font-exo text-xs text-gray-300 bg-cyber-darker p-2 rounded whitespace-pre-wrap">
                    {template.user_prompt}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Sample Outputs */}
      <Section title="Demo: Brew & Byte Campaign" icon={BarChart3} sectionKey="samples">
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-orbitron font-bold text-cyber-green mb-3">Instagram Captions</h4>
              {productSpec.sample_outputs.brew_and_byte_demo.instagram_captions.map((caption, index) => (
                <div key={index} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20 mb-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-cyber-cyan">Variant {caption.variant}</span>
                    <span className="text-sm text-cyber-green">Score: {caption.predicted_engagement_score}%</span>
                  </div>
                  <p className="font-exo text-sm text-gray-300">{caption.caption}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-orbitron font-bold text-cyber-green mb-3">TikTok Captions</h4>
              {productSpec.sample_outputs.brew_and_byte_demo.tiktok_captions.map((caption, index) => (
                <div key={index} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20 mb-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-cyber-cyan">Variant {caption.variant}</span>
                    <span className="text-sm text-cyber-green">Score: {caption.predicted_engagement_score}%</span>
                  </div>
                  <p className="font-exo text-sm text-gray-300">{caption.caption}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-cyber-green mb-3">Visual Content Prompt</h4>
            <div className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
              <p className="font-exo text-sm text-gray-300">
                {productSpec.sample_outputs.brew_and_byte_demo.image_prompt}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-cyber-green mb-3">Suggested Hashtags</h4>
            <div className="flex flex-wrap gap-2">
              {productSpec.sample_outputs.brew_and_byte_demo.suggested_hashtags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-cyber-cyan/20 text-cyber-cyan rounded-lg text-sm font-exo">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Scheduler Heuristic */}
      <Section title="Posting Schedule Optimization" icon={Calendar} sectionKey="scheduler">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Object.entries(productSpec.scheduler_heuristic).map(([platform, data]) => (
            <div key={platform} className="bg-cyber-dark p-4 rounded-lg border border-cyber-cyan/20">
              <h4 className="font-orbitron font-bold text-cyber-green mb-3 capitalize">{platform}</h4>
              <div className="space-y-2 mb-3">
                {data.optimal_times.map((time, index) => (
                  <div key={index} className="text-sm font-exo text-cyber-cyan">{time}</div>
                ))}
              </div>
              <p className="text-xs text-gray-400 font-exo">{data.reasoning}</p>
            </div>
          ))}
        </div>

        <div>
          <h4 className="font-orbitron font-bold text-cyber-green mb-3">Engagement Score Computation</h4>
          <p className="font-exo text-gray-300 mb-3">
            {productSpec.engagement_score_computation.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {productSpec.engagement_score_computation.features_used.map((feature, index) => (
              <div key={index} className="bg-cyber-dark p-2 rounded border border-cyber-cyan/20">
                <span className="font-exo text-sm text-gray-300">• {feature}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* APIs and Libraries */}
      <Section title="Technical Stack" icon={Code} sectionKey="apis">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {productSpec.apis_and_libs.map((item, index) => (
            <div key={index} className="bg-cyber-dark p-3 rounded-lg border border-cyber-cyan/20">
              <span className="font-exo text-sm text-gray-300">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Roadmap */}
      <Section title="Development Roadmap" icon={Calendar} sectionKey="roadmap">
        <div className="space-y-6">
          {productSpec.roadmap.map((sprint, index) => (
            <div key={index} className="bg-cyber-dark p-6 rounded-lg border border-cyber-cyan/20">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-orbitron font-bold text-cyber-cyan text-lg">
                  Sprint {sprint.sprint}: {sprint.title}
                </h4>
                <span className="px-3 py-1 bg-cyber-green/20 text-cyber-green rounded-lg text-sm font-exo">
                  {sprint.duration}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sprint.deliverables.map((deliverable, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyber-cyan rounded-full flex-shrink-0" />
                    <span className="font-exo text-sm text-gray-300">{deliverable}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

export default ProductSpec
