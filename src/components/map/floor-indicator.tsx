'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useFloorStore } from '@/stores/floor-store'
import { useAgentStore } from '@/stores/agent-store'
import { NAVIGATION_METHOD_LABELS } from '@/lib/constants'
import type { NavigationMethod } from '@/lib/types'

export function FloorIndicator() {
  const floors = useFloorStore((s) => s.floors)
  const activeFloorId = useFloorStore((s) => s.activeFloorId)
  const setActiveFloor = useFloorStore((s) => s.setActiveFloor)
  const navigateToFloor = useFloorStore((s) => s.navigateToFloor)
  const getAvailableConnections = useFloorStore((s) => s.getAvailableConnections)
  const selectedAgentId = useAgentStore((s) => s.selectedAgentId)
  const [expandedFloor, setExpandedFloor] = useState<number | null>(null)

  const connections = getAvailableConnections()

  const handleFloorClick = (floorId: number) => {
    if (expandedFloor === floorId) {
      setExpandedFloor(null)
    } else {
      setExpandedFloor(floorId)
    }
  }

  const handleNavigate = (targetFloorId: number, method: NavigationMethod) => {
    navigateToFloor(targetFloorId, method, selectedAgentId ?? undefined)
    setExpandedFloor(null)
  }

  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
      {floors.map((floor, index) => {
        const isActive = activeFloorId === floor.id
        const isExpanded = expandedFloor === floor.id
        const agentCount = useAgentStore.getState().getAgentsByFloor(floor.id).length

        return (
          <motion.div
            key={floor.id}
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <motion.button
              onClick={() => {
                if (isActive) {
                  handleFloorClick(floor.id)
                } else {
                  setActiveFloor(floor.id)
                }
              }}
              className="relative flex items-center gap-3 group"
              whileHover={{ x: -4 }}
            >
              <motion.span
                className="text-[11px] font-medium text-white/60 group-hover:text-white/90 transition-colors whitespace-nowrap font-mono"
                animate={{ opacity: isActive ? 1 : 0.5 }}
              >
                <span className="mr-1.5">{floor.icon}</span>
                {floor.name}
              </motion.span>

              <motion.div className="relative">
                <motion.div
                  className={`w-3 h-3 rounded-full border-2 transition-colors ${
                    isActive
                      ? 'border-white shadow-lg'
                      : 'border-white/30 group-hover:border-white/60'
                  }`}
                  style={{
                    backgroundColor: isActive ? floor.theme.accent : 'transparent',
                    boxShadow: isActive
                      ? `0 0 12px ${floor.theme.glow}80`
                      : 'none',
                  }}
                  whileHover={{ scale: 1.3 }}
                  animate={
                    isActive
                      ? {
                          boxShadow: [
                            `0 0 8px ${floor.theme.glow}40`,
                            `0 0 18px ${floor.theme.glow}80`,
                            `0 0 8px ${floor.theme.glow}40`,
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, duration: 2 }}
                />

                {agentCount > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[7px] font-mono text-white/70"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {agentCount}
                  </motion.span>
                )}
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {isExpanded && isActive && connections.length > 0 && (
                <motion.div
                  className="ml-7 mt-1 flex flex-col gap-1"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {connections.map((conn) => (
                    <motion.button
                      key={`${conn.targetFloorId}-${conn.method}`}
                      onClick={() => handleNavigate(conn.targetFloorId, conn.method)}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-colors text-left"
                      whileHover={{ x: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="text-[10px]">{conn.icon}</span>
                      <span className="text-[9px] font-mono text-white/50 uppercase tracking-wider">
                        {conn.label}
                      </span>
                      <span className="text-[8px] font-mono text-white/25 ml-auto">
                        {NAVIGATION_METHOD_LABELS[conn.method]?.split(' ')[0]}
                      </span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}
