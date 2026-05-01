'use client'

import { motion } from 'framer-motion'
import type { AgentFootprint as AgentFootprintType } from '@/lib/types'
import { FOOTPRINT_FADE_DURATION } from '@/lib/constants'
import { useNow } from '@/hooks/use-now'

interface AgentFootprintProps {
  footprint: AgentFootprintType
  color: string
}

export function AgentFootprint({ footprint, color }: AgentFootprintProps) {
  const now = useNow(500)
  const age = now - footprint.timestamp
  const fadeProgress = Math.min(age / FOOTPRINT_FADE_DURATION, 1)
  const opacity = 1 - fadeProgress
  const scale = 1 - fadeProgress * 0.5

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${footprint.position.x}%`,
        top: `${footprint.position.y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity, scale }}
      transition={{ duration: 0.3 }}
    >
      <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
        <ellipse cx="5" cy="4" rx="3" ry="2" fill={color} opacity={0.3 * opacity} />
        <ellipse cx="11" cy="4" rx="3" ry="2" fill={color} opacity={0.3 * opacity} />
        <ellipse cx="5" cy="10" rx="3" ry="2" fill={color} opacity={0.2 * opacity} />
        <ellipse cx="11" cy="10" rx="3" ry="2" fill={color} opacity={0.2 * opacity} />
        <ellipse cx="5" cy="16" rx="3" ry="2" fill={color} opacity={0.1 * opacity} />
        <ellipse cx="11" cy="16" rx="3" ry="2" fill={color} opacity={0.1 * opacity} />
      </svg>
    </motion.div>
  )
}
