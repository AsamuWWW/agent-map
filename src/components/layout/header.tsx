'use client'

import { motion } from 'framer-motion'
import { ThemeToggle } from './theme-toggle'
import { useFloorStore } from '@/stores/floor-store'

export function Header() {
  const activeFloorId = useFloorStore((s) => s.activeFloorId)
  const getActiveFloor = useFloorStore((s) => s.getActiveFloor)
  const activeFloor = getActiveFloor()

  return (
    <motion.header
      className="absolute top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-5"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
    >
      <div className="flex items-center gap-3">
        <motion.div
          className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 flex items-center justify-center"
          whileHover={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.5 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1L2 4V11L8 14L14 11V4L8 1Z"
              stroke="rgba(251,191,36,0.8)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="8" cy="7.5" r="2" fill="rgba(251,191,36,0.4)" />
            <path d="M8 5.5V2M8 13V9.5" stroke="rgba(251,191,36,0.5)" strokeWidth="0.8" />
          </svg>
        </motion.div>
        <div>
          <h1 className="text-sm font-semibold text-white/90 font-mono tracking-wide">
            AGENT MAP
          </h1>
          <p className="text-[10px] text-white/30 font-mono uppercase tracking-widest">
            Hogwarts Castle
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <motion.div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-wider"
          style={{
            backgroundColor: `${activeFloor?.theme.accent}10`,
            borderColor: `${activeFloor?.theme.accent}30`,
            color: `${activeFloor?.theme.accent}cc`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          key={activeFloorId}
        >
          <span>{activeFloor?.icon}</span>
          <span>{activeFloor?.name}</span>
        </motion.div>

        <motion.div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-emerald-400"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="text-[10px] font-mono text-emerald-400/80 uppercase tracking-wider">
            Live
          </span>
        </motion.div>
        <ThemeToggle />
      </div>
    </motion.header>
  )
}
