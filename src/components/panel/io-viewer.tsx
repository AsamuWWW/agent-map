'use client'

import { motion } from 'framer-motion'
import type { AgentIO } from '@/lib/types'

interface IOViewerProps {
  recentIO: AgentIO[]
}

export function IOViewer({ recentIO }: IOViewerProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">
        Recent I/O
      </h4>
      {recentIO.map((io, index) => (
        <motion.div
          key={io.timestamp}
          className="space-y-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/60" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/60">
                Input
              </span>
            </div>
            <p className="text-xs text-white/70 font-mono leading-relaxed">
              {io.input}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/60">
                Output
              </span>
            </div>
            <p className="text-xs text-white/70 font-mono leading-relaxed">
              {io.output}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
