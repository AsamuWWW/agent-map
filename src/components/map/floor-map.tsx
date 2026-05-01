'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useAgentStore } from '@/stores/agent-store'
import { useFloorStore } from '@/stores/floor-store'
import { AgentAvatar } from './agent-avatar'
import { AgentFootprint } from './agent-footprint'
import { FloorIndicator } from './floor-indicator'
import { FloorTaskPanel } from './floor-task-panel'

export function FloorMap() {
  const agents = useAgentStore((s) => s.agents)
  const selectedAgentId = useAgentStore((s) => s.selectedAgentId)
  const selectAgent = useAgentStore((s) => s.selectAgent)
  const activeFloorId = useFloorStore((s) => s.activeFloorId)
  const getActiveFloor = useFloorStore((s) => s.getActiveFloor)

  const activeFloor = getActiveFloor()
  const floorAgents = agents.filter((a) => a.currentFloor === activeFloorId)

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFloorId}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 30% 40%, ${activeFloor?.theme.secondary} 0%, ${activeFloor?.theme.primary} 50%, #0a0a0f 100%)`,
            }}
          />

          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`castle-grid-${activeFloorId}`} width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
              <radialGradient id={`floor-glow-${activeFloorId}`}>
                <stop offset="0%" stopColor={activeFloor?.theme.glow} stopOpacity="0.15" />
                <stop offset="100%" stopColor={activeFloor?.theme.glow} stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#castle-grid-${activeFloorId})`} />
            <circle cx="50%" cy="45%" r="40%" fill={`url(#floor-glow-${activeFloorId})`} />
          </svg>

          <div className="absolute inset-0 opacity-15">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-full"
                style={{ left: `${10 * i + 5}%` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.05, 0.2, 0.05] }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + i * 0.7,
                  delay: i * 0.4,
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    background: `linear-gradient(to bottom, transparent, ${activeFloor?.theme.accent}20, transparent)`,
                  }}
                />
              </motion.div>
            ))}
          </div>

          <div className="absolute top-6 left-6 z-20">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{activeFloor?.icon}</span>
                <h2 className="text-white/85 text-sm font-semibold font-mono tracking-widest uppercase">
                  {activeFloor?.name}
                </h2>
              </div>
              <p className="text-white/30 text-[10px] font-mono uppercase tracking-wider">
                {activeFloor?.subtitle}
              </p>
              <p className="text-white/40 text-xs font-mono mt-2 max-w-xs leading-relaxed">
                {activeFloor?.description}
              </p>
            </motion.div>
          </div>

          <FloorIndicator />

          <FloorTaskPanel />

          <div className="absolute inset-0 z-10">
            {floorAgents.map((agent) => (
              <div key={agent.id}>
                {agent.footprints
                  .filter((fp) => fp.position.floor === activeFloorId)
                  .map((fp) => (
                    <AgentFootprint
                      key={fp.id}
                      footprint={fp}
                      color={activeFloor?.theme.accent || '#53a8b6'}
                    />
                  ))}
              </div>
            ))}
          </div>

          <div className="absolute inset-0 z-20">
            {floorAgents.map((agent) => (
              <motion.div
                key={agent.id}
                className="absolute"
                style={{
                  left: `${agent.position.x}%`,
                  top: `${agent.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                animate={{ x: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              >
                <AgentAvatar
                  agent={agent}
                  isSelected={selectedAgentId === agent.id}
                  onClick={() =>
                    selectAgent(selectedAgentId === agent.id ? null : agent.id)
                  }
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
