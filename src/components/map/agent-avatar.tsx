'use client'

import { motion } from 'framer-motion'
import type { AgentInfo } from '@/lib/types'

interface AgentAvatarProps {
  agent: AgentInfo
  isSelected: boolean
  onClick: () => void
}

const STATUS_COLORS: Record<string, string> = {
  idle: 'from-slate-500 to-slate-600',
  working: 'from-cyan-400 to-blue-500',
  completed: 'from-emerald-400 to-green-500',
  error: 'from-red-400 to-rose-500',
  waiting: 'from-amber-400 to-orange-500',
}

const STATUS_GLOW: Record<string, string> = {
  idle: 'shadow-slate-500/30',
  working: 'shadow-cyan-400/50',
  completed: 'shadow-emerald-400/50',
  error: 'shadow-red-400/50',
  waiting: 'shadow-amber-400/50',
}

export function AgentAvatar({ agent, isSelected, onClick }: AgentAvatarProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative flex flex-col items-center gap-1 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={
        agent.status === 'working'
          ? {
              y: [0, -4, 0],
              transition: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' },
            }
          : {}
      }
    >
      <motion.div
        className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${STATUS_COLORS[agent.status]} flex items-center justify-center text-2xl ${isSelected ? `ring-2 ring-white/80 ${STATUS_GLOW[agent.status]} shadow-lg` : 'shadow-md'}`}
        animate={
          agent.status === 'working'
            ? { boxShadow: ['0 0 15px rgba(6,182,212,0.3)', '0 0 30px rgba(6,182,212,0.6)', '0 0 15px rgba(6,182,212,0.3)'] }
            : {}
        }
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="relative z-10">{agent.avatar}</span>
        {agent.status === 'working' && (
          <motion.div
            className="absolute inset-0 rounded-full bg-cyan-400/20"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        )}
      </motion.div>

      <motion.span
        className="text-xs font-medium text-white/80 bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {agent.name}
      </motion.span>

      {agent.status === 'working' && (
        <motion.div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1 h-1 rounded-full bg-cyan-400"
              animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
            />
          ))}
        </motion.div>
      )}
    </motion.button>
  )
}
