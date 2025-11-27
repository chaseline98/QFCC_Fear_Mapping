'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CoachVoices } from '@/lib/types/coachVoice'
import SoulWare from '@/components/SoulWare'
import { Feedback } from '@/lib/types/feedback'

interface ResponseCardProps {
  feedback: Feedback
  progress: number // 0-6 (number of nano-cases completed)
  onContinue: () => void
}

export default function ResponseCard({ feedback, progress, onContinue }: ResponseCardProps) {
  const voice = CoachVoices[feedback.tone as keyof typeof CoachVoices] || CoachVoices['coaching']
  const [confidence, setConfidence] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Parse cbmFlex to extract First Rep and Applied Rep
  const parseCBMFlex = (cbmText: string) => {
    // Split on "Applied rep:" to get first and applied parts
    const parts = cbmText.split(/Applied rep:/i);
    
    if (parts.length === 2) {
      // Extract first rep (remove "First rep:" prefix and capitalize first letter)
      let firstRep = parts[0].replace(/First rep:/i, '').trim();
      firstRep = firstRep.charAt(0).toUpperCase() + firstRep.slice(1);
      
      // Extract applied rep and capitalize first letter
      let appliedRep = parts[1].trim();
      appliedRep = appliedRep.charAt(0).toUpperCase() + appliedRep.slice(1);
      
      return { firstRep, appliedRep };
    }
    
    // Fallback if parsing fails
    return { firstRep: cbmText, appliedRep: '' };
  };

  const handleConfidenceSubmit = async () => {
    if (!confidence) return
    setIsSubmitting(true)

    try {
      // Get session data
      const sessionId = sessionStorage.getItem('sessionId') || `session_${Date.now()}`
      const userId = sessionStorage.getItem('userId') || 'anonymous'

      // Save to sessionStorage for local tracking
      sessionStorage.setItem('sessionId', sessionId)
      sessionStorage.setItem(`scenario_${progress + 1}_confidence`, confidence.toString())

      // Save to Airtable
      const response = await fetch('/api/airtable/record-confidence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId,
          sessionId: sessionId,
          scenarioResponseId: feedback.id,
          feedbackUID: feedback.uid,
          scenarioNumber: progress + 1, // Current scenario number (1-6)
          processorType: feedback.primaryProcessor,
          loopZone: feedback.focusZone,
          confidenceRating: confidence,
        }),
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to save confidence rating')
      }

      console.log('✅ Confidence saved successfully:', data)

      // Move to the next scenario
      onContinue()
    } catch (err) {
      console.error('❌ Error saving confidence:', err)
      alert('Could not save your confidence rating. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const { firstRep, appliedRep } = parseCBMFlex(feedback.cbmFlex);

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-[#FEF7E5] to-[#D4C4A0] flex flex-col">
      
      {/* Brush-Stroke Accent - Top Right */}
      <div className="absolute top-0 right-0 w-40 md:w-64 opacity-20 pointer-events-none select-none">
        <img src="/images/yugen_swoop_horizontal.png" alt="" />
      </div>

      {/* Main Content Container */}
      <section className="max-w-4xl mx-auto px-6 md:px-8 py-12 relative z-10 w-full">
        
        {/* Branded Header - OUTSIDE Card, Centered */}
        <div className="flex items-center justify-center gap-5 mb-8">
          <img
            src="/images/jenn-yugen-jukanji-logo-red.png"
            alt="Jukanji Logo"
            className="w-20 md:w-24"
          />
          <div className="text-left">
            <h1 className="font-spaceGrotesk text-3xl md:text-4xl">
              <span className="text-[#CC1A1A]">Soul</span>
              <span className="text-[#2C2C25]">Ware</span>
              <sup className="text-[#2C2C25] text-sm">™</sup>{' '}
              <span className="text-[#FF6B35]">OS</span>
            </h1>
            <p className="text-base text-[#2C2C25]/70 font-inter mt-1">
              Mission 1 // Awareness Patch v1.0
            </p>
          </div>
        </div>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border-2 border-[#ABB5A0] border-opacity-40 bg-white bg-opacity-90 backdrop-blur-md shadow-xl p-8 md:p-12"
        >
          {/* Card Header */}
          <div className="text-center mb-10">
            <p className="text-xs font-inter text-[#2C2C25]/60 mb-2">
              {feedback.focusZone} • {feedback.primaryProcessor} • Results
            </p>
            <p className="text-sm font-inter text-[#2C2C25]/80 mb-4">
              QUACK FOR COURAGE CHALLENGE™
            </p>
            <h2 className="text-2xl md:text-3xl font-spaceGrotesk font-bold text-[#FF6B35]">
              MRI Insight + CBM Flex
            </h2>
          </div>

          {/* MRI Insight Section - DOUBLED SIZE */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-8 bg-[#FEF7E5]/60 rounded-2xl p-10 border border-[#ABB5A0]/30 shadow-sm"
          >
            <h3 className="font-bold text-lg tracking-widest mb-2 text-[#FF6B35]">
              MRI INSIGHT
            </h3>
            <p className="text-sm text-[#2C2C25]/50 mb-5 font-inter italic">
              What you noticed
            </p>
            <p className="text-[#2C2C25]/90 font-inter leading-relaxed text-lg">
              {feedback.mriInsight}
            </p>
          </motion.section>

          {/* CBM Flex Container - DOUBLED SIZE, NO EMOJI */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-[#FEF7E5]/80 border-l-4 border-[#FF6B35] rounded-lg p-12 mb-8 shadow-sm"
          >
            <h2 className="font-bold text-lg tracking-widest mb-2 text-[#FF6B35]">
              CBM FLEX
            </h2>
            <p className="text-sm text-[#2C2C25]/50 mb-6 font-inter italic">
              Your override move
            </p>
            <p className="text-[#2C2C25]/80 mb-8 leading-relaxed font-inter text-base">
              Practice noticing when your loop activates. These two reps help you translate awareness into action.
            </p>

            {/* First Rep */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-[#FAF6EF] border-l-4 border-[#7BB7A2] p-8 rounded-md mb-8 transition-all hover:scale-[1.01] hover:shadow-md"
            >
              <h3 className="uppercase tracking-wide font-spaceGrotesk text-[#7BB7A2] text-base mb-3">
                First Rep
              </h3>
              <p className="text-[#2C2C25]/90 leading-relaxed font-inter text-base">
                {firstRep}
              </p>
              <p className="italic text-[#2C2C25]/70 text-sm mt-4 font-inter">
                Low-stakes practice → awareness in motion.
              </p>
            </motion.div>

            {/* Applied Rep */}
            {appliedRep && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="bg-[#EDF6F2] border-l-4 border-[#5C9E8B] p-8 rounded-md transition-all hover:scale-[1.01] hover:shadow-md"
              >
                <h3 className="uppercase tracking-wide font-spaceGrotesk text-[#5C9E8B] text-base mb-3">
                  Applied Rep
                </h3>
                <p className="text-[#2C2C25]/90 leading-relaxed font-inter text-base">
                  {appliedRep}
                </p>
                <p className="italic text-[#2C2C25]/70 text-sm mt-4 font-inter">
                  Real-world application → confidence in motion.
                </p>
              </motion.div>
            )}

            <p className="mt-8 italic text-[#2C2C25]/60 text-sm text-center font-inter">
              Every independent choice rewires your default settings.
            </p>
          </motion.div>

          {/* Deeper Pattern Section */}
          {feedback.deeperPattern && (
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mb-8 bg-[#E8F4F8]/60 rounded-2xl p-6 border border-[#7BB7A2]/30 shadow-sm"
            >
              <h3 className="font-bold text-sm tracking-widest mb-1 text-[#5C9E8B]">
                🔍 DEEPER PATTERN
              </h3>
              <p className="text-xs text-[#2C2C25]/50 mb-3 font-inter italic">
                The system beneath the surface
              </p>
              <p className="text-[#2C2C25]/90 font-inter leading-relaxed text-base">
                {feedback.deeperPattern}
              </p>
            </motion.section>
          )}

          {/* Micro Practice Section */}
          {feedback.microPractice && (
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mb-8 bg-[#F5F0E8]/60 rounded-2xl p-6 border border-[#D4A574]/30 shadow-sm"
            >
              <h3 className="font-bold text-sm tracking-widest mb-1 text-[#D4A574]">
                ⚡ MICRO PRACTICE
              </h3>
              <p className="text-xs text-[#2C2C25]/50 mb-3 font-inter italic">
                Your next small step
              </p>
              <p className="text-[#2C2C25]/90 font-inter leading-relaxed text-base">
                {feedback.microPractice}
              </p>
            </motion.section>
          )}

          {/* Progress Tracker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-10 text-center"
          >
            <p className="text-xs font-inter text-[#2C2C25]/60 mb-4 tracking-wider">
              CBM REP TRACKER // NANO-CASE PROGRESS
            </p>
            <div className="flex justify-center gap-2 mb-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.3 }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i < progress ? 'bg-[#FF6B35] shadow-md' : 'bg-[#E0E0E0]'
                  }`}
                  title={`Scenario ${i + 1}${i < progress ? ' - Completed' : ''}`}
                />
              ))}
            </div>
            <p className="text-xs font-inter text-[#2C2C25]/60 mb-8">
              {progress} of 6 nano-cases completed
            </p>
          </motion.div>

          {/* Confidence Rating Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            className="mt-10 border-t border-[#D4C4A0]/40 pt-6 text-center"
          >
            <h3 className="font-spaceGrotesk text-lg text-[#FF6B35] font-semibold mb-3">
              Confidence Check
            </h3>
            <p className="font-inter text-sm text-[#2C2C25]/80 mb-4">
              On a scale of 1 – 5, how much does this reflection feel like you right now?
            </p>

            <div className="flex justify-center gap-3 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setConfidence(i + 1)}
                  disabled={isSubmitting}
                  className={`w-12 h-12 rounded-full font-inter text-sm font-medium transition-all ${
                    confidence === i + 1
                      ? 'bg-[#FF6B35] text-white shadow-md scale-110'
                      : 'bg-white border border-[#ABB5A0]/40 text-[#2C2C25]/70 hover:bg-[#FEF7E5]'
                  } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {i + 1}
                </motion.button>
              ))}
            </div>

            {confidence && !isSubmitting && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-sm text-[#7BB7A2] mb-2 font-inter">
                  Confidence logged. Awareness sync updated.
                </p>
                <p className="text-xs italic text-[#2C2C25]/60 font-inter mb-2">
                  Response saved – confidence {confidence}/5
                </p>
              </motion.div>
            )}
            <p className="text-xs text-[#2C2C25]/60 italic font-inter">
              Every rating helps calibrate your SoulWare OS for the next scenario.
            </p>
          </motion.div>

          {/* Continue Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-8 text-center"
          >
            <motion.button
              whileHover={confidence && !isSubmitting ? { scale: 1.05 } : {}}
              whileTap={confidence && !isSubmitting ? { scale: 0.95 } : {}}
              onClick={handleConfidenceSubmit}
              disabled={!confidence || isSubmitting}
              className={`${
                confidence && !isSubmitting
                  ? 'bg-[#FF6B35] hover:bg-[#CC1A1A]'
                  : 'bg-[#E0E0E0] text-[#A0A0A0] cursor-not-allowed'
              } text-white px-10 py-4 rounded-full font-inter font-semibold transition-all shadow-lg hover:shadow-xl`}
            >
              {isSubmitting 
                ? 'Saving...' 
                : progress < 6 
                  ? `Continue to Scenario ${progress + 1} →` 
                  : 'Complete Challenge →'
              }
            </motion.button>
          </motion.div>

          {/* Footer inside card */}
          <footer className="mt-12 text-center text-sm text-[#2C2C25] opacity-60 font-inter">
            <p className="font-bold"><SoulWare /> OS · Mission 1 // Awareness Patch v1.0</p>
            <p>The Circle · A Jenn Yūgen Community · © 2025</p>
          </footer>
        </motion.div>
      </section>

      {/* Jukanji Author Mark Footer */}
      <footer className="mt-auto pt-16 pb-12 flex flex-col items-center text-center text-sm text-[#2C2C25] opacity-70 relative z-10">
        <img
          src="/images/jenn-yugen-jukanji-logo-red.png"
          alt="Jukanji Author Mark"
          className="w-10 mb-2 opacity-80"
        />
        <p className="font-inter">
          © Jenn Yūgen | <SoulWare /> Beta
        </p>
      </footer>
    </div>
  )
}
