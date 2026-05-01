'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useFloorStore } from '@/stores/floor-store'
import { useAgentStore } from '@/stores/agent-store'
import { useNow } from '@/hooks/use-now'

const STATUS_COLORS: Record<string, string> = {
  pending: '#6b7280',
  in_progress: '#3b82f6',
  completed: '#22c55e',
  failed: '#ef4444',
}

const STATUS_LABELS: Record<string, string> = {
  pending: 'PENDING',
  in_progress: 'IN PROGRESS',
  completed: 'COMPLETED',
  failed: 'FAILED',
}

export function FloorTaskPanel() {
  const activeFloorId = useFloorStore((s) => s.activeFloorId)
  const getTasksByFloor = useFloorStore((s) => s.getTasksByFloor)
  const updateTask = useFloorStore((s) => s.updateTask)
  const assignTask = useAgentStore((s) => s.assignTask)
  const agents = useAgentStore((s) => s.agents)
  const [collapsed, setCollapsed] = useState(false)
  const now = useNow(5000)

  const tasks = getTasksByFloor(activeFloorId)

  const handleAssign = (taskId: string) => {
    const floorAgents = agents.filter((a) => a.currentFloor === activeFloorId)
    if (floorAgents.length === 0) return

    const agent = floorAgents[0]
    assignTask(agent.id, taskId)
    updateTask(activeFloorId, taskId, {
      assignedAgentId: agent.id,
      status: 'in_progress',
    })
  }

  const handleComplete = (taskId: string) => {
    updateTask(activeFloorId, taskId, {
      status: 'completed',
      completedAt: Date.now(),
    })
  }

  return (
    <div className="absolute bottom-6 left-6 z-30">
      <motion.div
        className="bg-[#0d1117]/90 backdrop-blur-xl border border-white/[0.06] rounded-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/[0.02] transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs">📜</span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
              Floor Tasks
            </span>
            <span className="text-[9px] font-mono text-white/20 bg-white/[0.04] px-1.5 py-0.5 rounded">
              {tasks.length}
            </span>
          </div>
          <motion.svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            animate={{ rotate: collapsed ? 0 : 180 }}
            className="text-white/30"
          >
            <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </button>

        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-3 space-y-2 max-h-48 overflow-y-auto">
                {tasks.length === 0 ? (
                  <p className="text-[10px] font-mono text-white/20 text-center py-2">
                    No tasks on this floor
                  </p>
                ) : (
                  tasks.map((task) => {
                    const assignedAgent = task.assignedAgentId
                      ? agents.find((a) => a.id === task.assignedAgentId)
                      : null

                    return (
                      <motion.div
                        key={task.id}
                        className="bg-white/[0.02] border border-white/[0.04] rounded-lg p-2.5"
                        whileHover={{ borderColor: 'rgba(255,255,255,0.1)' }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-mono text-white/80 truncate">
                              {task.name}
                            </p>
                            <p className="text-[9px] font-mono text-white/30 mt-0.5 line-clamp-1">
                              {task.description}
                            </p>
                          </div>
                          <span
                            className="text-[8px] font-mono px-1.5 py-0.5 rounded-full shrink-0"
                            style={{
                              color: STATUS_COLORS[task.status],
                              backgroundColor: `${STATUS_COLORS[task.status]}15`,
                              border: `1px solid ${STATUS_COLORS[task.status]}30`,
                            }}
                          >
                            {STATUS_LABELS[task.status]}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {assignedAgent ? (
                            <span className="text-[9px] font-mono text-white/40">
                              {assignedAgent.avatar} {assignedAgent.name}
                            </span>
                          ) : (
                            <span className="text-[9px] font-mono text-white/20">
                              Unassigned
                            </span>
                          )}

                          <div className="flex items-center gap-1">
                            {task.status === 'pending' && (
                              <motion.button
                                onClick={() => handleAssign(task.id)}
                                className="text-[8px] font-mono text-white/50 bg-white/[0.04] hover:bg-white/[0.08] px-2 py-0.5 rounded transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Assign
                              </motion.button>
                            )}
                            {task.status === 'in_progress' && (
                              <motion.button
                                onClick={() => handleComplete(task.id)}
                                className="text-[8px] font-mono text-emerald-400/70 bg-emerald-400/[0.06] hover:bg-emerald-400/[0.12] px-2 py-0.5 rounded transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Complete
                              </motion.button>
                            )}
                            {task.completedAt && (
                              <span className="text-[8px] font-mono text-white/20">
                                {((now - task.completedAt) / 1000 / 60).toFixed(0)}m ago
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )
                  })
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
