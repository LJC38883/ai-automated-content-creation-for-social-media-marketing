import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ChevronLeft, Upload, Check } from 'lucide-react'
import productSpec from '../data/productSpec.json'

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})

  const steps = [
    {
      title: 'Brand Identity',
      fields: productSpec.onboarding_fields.slice(0, 3)
    },
    {
      title: 'Audience & Goals',
      fields: productSpec.onboarding_fields.slice(3, 6)
    },
    {
      title: 'Platform Setup',
      fields: productSpec.onboarding_fields.slice(6)
    }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderField = (field: any) => {
    const fieldKey = field.label.toLowerCase().replace(/\s+/g, '_')
    
    if (field.label === 'Brand Assets') {
      return (
        <div key={field.label} className="space-y-2">
          <label className="block text-cyber-cyan font-orbitron font-bold">
            {field.label}
          </label>
          <p className="text-sm text-gray-400 font-exo">{field.description}</p>
          <div className="border-2 border-dashed border-cyber-cyan/50 rounded-lg p-8 text-center hover:border-cyber-cyan transition-colors">
            <Upload className="w-8 h-8 text-cyber-cyan mx-auto mb-2" />
            <p className="text-cyber-cyan font-exo">Click to upload or drag files here</p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, PDF up to 10MB</p>
          </div>
        </div>
      )
    }

    if (field.label === 'Industry' || field.label === 'Brand Voice' || field.label === 'Campaign Goals') {
      const options = field.label === 'Industry' 
        ? ['Food & Beverage', 'Technology', 'Retail', 'Healthcare', 'Finance', 'Education', 'Other']
        : field.label === 'Brand Voice'
        ? ['Professional', 'Casual', 'Playful', 'Authoritative', 'Friendly']
        : ['Brand Awareness', 'Lead Generation', 'Sales', 'Community Building', 'Thought Leadership']

      return (
        <div key={field.label} className="space-y-2">
          <label className="block text-cyber-cyan font-orbitron font-bold">
            {field.label}
          </label>
          <p className="text-sm text-gray-400 font-exo">{field.description}</p>
          <select
            className="w-full bg-cyber-darker border border-cyber-cyan/30 rounded-lg px-4 py-3 text-white focus:border-cyber-cyan focus:outline-none font-exo"
            value={formData[fieldKey] || ''}
            onChange={(e) => handleInputChange(fieldKey, e.target.value)}
          >
            <option value="">Select {field.label}</option>
            {options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      )
    }

    return (
      <div key={field.label} className="space-y-2">
        <label className="block text-cyber-cyan font-orbitron font-bold">
          {field.label}
        </label>
        <p className="text-sm text-gray-400 font-exo">{field.description}</p>
        <textarea
          className="w-full bg-cyber-darker border border-cyber-cyan/30 rounded-lg px-4 py-3 text-white focus:border-cyber-cyan focus:outline-none font-exo resize-none"
          rows={3}
          placeholder={`Enter your ${field.label.toLowerCase()}...`}
          value={formData[fieldKey] || ''}
          onChange={(e) => handleInputChange(fieldKey, e.target.value)}
        />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-orbitron font-black text-4xl mb-2 neon-text">
          {productSpec.ui_copy.onboarding.welcome_title}
        </h1>
        <p className="text-gray-300 font-exo text-lg">
          {productSpec.ui_copy.onboarding.welcome_subtitle}
        </p>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-orbitron font-bold ${
                index <= currentStep 
                  ? 'bg-cyber-cyan text-cyber-dark' 
                  : 'bg-cyber-darker border border-cyber-cyan/30 text-gray-400'
              }`}>
                {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-24 h-1 mx-4 ${
                  index < currentStep ? 'bg-cyber-cyan' : 'bg-cyber-darker'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm font-exo">
          {steps.map((step, index) => (
            <span key={step.title} className={
              index <= currentStep ? 'text-cyber-cyan' : 'text-gray-400'
            }>
              {step.title}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Form */}
      <motion.div
        className="cyber-card"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        key={currentStep}
      >
        <h2 className="text-2xl font-orbitron font-bold mb-6 text-cyber-cyan">
          {steps[currentStep].title}
        </h2>
        
        <div className="space-y-6">
          {steps[currentStep].fields.map(renderField)}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <motion.button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-orbitron font-bold transition-all ${
              currentStep === 0
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-cyber-darker border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10'
            }`}
            whileHover={currentStep > 0 ? { scale: 1.05 } : {}}
            whileTap={currentStep > 0 ? { scale: 0.95 } : {}}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </motion.button>

          <motion.button
            onClick={nextStep}
            className="flex items-center space-x-2 cyber-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>
              {currentStep === steps.length - 1 ? 'Complete Setup' : 'Continue'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Onboarding
