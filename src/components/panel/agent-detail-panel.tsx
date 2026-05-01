'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useAgentStore } from '@/stores/agent-store'
import { useFloorStore } from '@/stores/floor-store'
import { StatusBadge } from './status-badge'
import { IOViewer } from './io-viewer'
import { useNow } from '@/hooks/use-now'

export function AgentDetailPanel() {
  const selectedAgentId = useAgentStore((s) => s.selectedAgentId)
  const selectAgent = useAgentStore((s) => s.selectAgent)
  const getAgentById = useAgentStore((s) => s.getAgentById)
  const getFloorById = useFloorStore((s) => s.getFloorById)
  const now = useNow(1000)

  const agent = selectedAgentId ? getAgentById(selectedAgentId) : undefined
  const currentFloor = agent ? getFloorById(agent.currentFloor) : undefined

  return (
    <AnimatePresence>
      {agent && (
        <motion.div
          className="absolute right-0 top-0 bottom-0 w-96 z-40"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className="h-full bg-[#0d1117]/95 backdrop-blur-xl border-l border-white/[0.08] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-xl"
                  animate={
                    agent.status === 'working'
                      ? { rotate: [0, 5, -5, 0] }
                      : {}
                  }
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {agent.avatar}
                </motion.div>
                <div>
                  <h3 className="text-sm font-semibold text-white/90 font-mono">
                    {agent.name}
                  </h3>
                  <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider">
                    {agent.type}
                  </p>
                </div>
              </div>
              <motion.button
                onClick={() => selectAgent(null)}
                className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/[0.08] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="flex items-center justify-between">
                <StatusBadge status={agent.status} />
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{currentFloor?.icon}</span>
                  <span className="text-[10px] font-mono text-white/30">
                    {currentFloor?.name}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2">
                  Task
                </h4>
                <p className="text-sm text-white/70 font-mono leading-relaxed">
                  {agent.taskDescription}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">
                    Progress
                  </h4>
                  <span className="text-xs font-mono text-white/60">
                    {agent.progress}%
                  </span>
                </div>
                <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${agent.progress}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/30 mb-1">
                    Position
                  </p>
                  <p className="text-xs font-mono text-white/70">
                    X: {agent.position.x.toFixed(1)}%
                  </p>
                  <p className="text-xs font-mono text-white/70">
                    Y: {agent.position.y.toFixed(1)}%
                  </p>
                </div>
                <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/30 mb-1">
                    Last Active
                  </p>
                  <p className="text-xs font-mono text-white/70">
                    {((now - agent.lastActive) / 1000).toFixed(0)}s ago
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2">
                  Assigned Tasks
                </h4>
                {agent.assignedTasks.length === 0 ? (
                  <p className="text-[10px] font-mono text-white/20">No tasks assigned</p>
                ) : (
                  <div className="space-y-1">
                    {agent.assignedTasks.map((taskId) => (
                      <div
                        key={taskId}
                        className="text-[10px] font-mono text-white/50 bg-white/[0.02] border border-white/[0.04] rounded px-2 py-1"
                      >
                        {taskId}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2">
                  Floor History
                </h4>
                {agent.floorHistory.length === 0 ? (
                  <p className="text-[10px] font-mono text-white/20">No transitions yet</p>
                ) : (
                  <div className="space-y-1.5">
                    {[...agent.floorHistory].reverse().slice(0, 8).map((transition, i) => {
                      const fromFloor = getFloorById(transition.fromFloor)
                      const toFloor = getFloorById(transition.toFloor)
                      return (
                        <motion.div
                          key={`${transition.timestamp}-${i}`}
                          className="flex items-center gap-2 text-[10px] font-mono bg-white/[0.02] border border-white/[0.04] rounded-lg px-2.5 py-2"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <span className="text-xs">
                            {fromFloor?.icon || '📍'}
                          </span>
                          <span className="text-white/50">
                            {fromFloor?.name || `Floor ${transition.fromFloor}`}
                          </span>
                          <span className="text-white/20 mx-0.5">
                            {transition.method === 'staircase' ? '🪜' :
                             transition.method === 'floo_network' ? '🔥' :
                             transition.method === 'portkey' ? '🗝️' : '🛗'}
                          </span>
                          <span className="text-white/50">
                            {toFloor?.name || `Floor ${transition.toFloor}`}
                          </span>
                          <span className="text-white/20 ml-auto text-[9px]">
                            {((now - transition.timestamp) / 60000).toFixed(0)}m ago
                          </span>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </div>

              <IOViewer recentIO={agent.recentIO} />
            </div>

            <div className="p-5 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 text-[10px] font-mono text-white/30">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: currentFloor?.theme.accent }}
                />
                Agent ID: {agent.id}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
