'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface MissionHeaderProps {
  progress: number // 0–6 nano-cases completed
  phaseLabel: string // "Nano-Case 1 of 6", "Nano-Case Initialization", "Insight Unlocked"
  accentMode?: 'transition' | 'scenario' | 'response'
}

export default function MissionHeader({ progress, phaseLabel, accentMode = 'scenario' }: MissionHeaderProps) {
  const colors = {
    transition: { accent: '#FFB366', progress: '#FFB366' },
    scenario: { accent: '#FF6B35', progress: '#FF6B35' },
    response: { accent: '#CC1A1A', progress: '#CC1A1A' },
  }

  const { accent, progress: progressColor } = colors[accentMode]

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center px-6 md:px-8 mt-6 mb-8"
    >
      {/* Jukanji Logo */}
      <div className="relative mb-4">
        <div className="absolute top-0 left-0 w-24 h-24 bg-[rgba(255,107,53,0.1)] blur-3xl rounded-full -z-10" />
        <Link href="/">
          <img
            src="/images/jenn-yugen-jukanji-logo-red.png"
            alt="Jenn Yugen circular mark"
            className="w-16 md:w-20 opacity-95 drop-shadow-[0_6px_12px_rgba(204,65,37,0.25)] cursor-pointer hover:scale-105 transition-transform"
          />
        </Link>
      </div>

      {/* Title */}
      <h1 className="font-spaceGrotesk text-xl md:text-2xl lg:text-3xl tracking-wide text-[#2C2C25] mb-1 text-center">
        <span className="font-semibold" style={{ color: accent }}>SOULWARE</span>
        <span className="font-light"> OS //</span>
        <span className="font-semibold" style={{ color: progressColor }}> QUACK FOR COURAGE MODULE</span>
      </h1>

      {/* Subtitle */}
      <p className="font-inter text-[#2C2C25]/80 text-sm md:text-base text-center">
        Override Sequence // Level 1 — Awareness Patch
      </p>

      {/* Phase Label */}
      <p className="font-inter text-[#2C2C25]/60 text-xs mt-1 tracking-wide text-center">
        Patch Timeline // Mission 1 Progress: {phaseLabel}
      </p>

      {/* Progress Bar */}
      <div className="mt-3 w-full max-w-md h-2 bg-[#EAEAEA] rounded-full overflow-hidden">
        <motion.div
          className="h-2 rounded-full"
          style={{ backgroundColor: progressColor }}
          initial={{ width: 0 }}
          animate={{ width: `${(progress / 6) * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </motion.header>
  )
}