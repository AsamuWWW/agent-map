'use client'

import { motion } from 'framer-motion'
import type { AgentStatus } from '@/lib/types'

interface StatusBadgeProps {
  status: AgentStatus
}

const STATUS_CONFIG: Record<AgentStatus, { label: string; color: string; bg: string }> = {
  idle: { label: 'IDLE', color: 'text-slate-400', bg: 'bg-slate-500/20' },
  working: { label: 'WORKING', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
  completed: { label: 'DONE', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  error: { label: 'ERROR', color: 'text-red-400', bg: 'bg-red-500/20' },
  waiting: { label: 'WAITING', color: 'text-amber-400', bg: 'bg-amber-500/20' },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status]

  return (
    <motion.span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold tracking-wider ${config.color} ${config.bg} border border-current/20`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
    >
      {status === 'working' && (
        <motion.span
          className="w-1.5 h-1.5 rounded-full bg-current"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        />
      )}
      {config.label}
    </motion.span>
  )
}
