'use client'

import { useEffect, useRef } from 'react'
import { useAgentStore } from '@/stores/agent-store'
import { useFloorStore } from '@/stores/floor-store'
import type { AgentStatus, AgentFootprint } from '@/lib/types'
import { AGENT_UPDATE_INTERVAL, FLOOR_TRANSITION_INTERVAL } from '@/lib/constants'

const STATUS_CYCLE: AgentStatus[] = ['idle', 'working', 'working', 'completed', 'working', 'idle']

export function useAgentData() {
  const agents = useAgentStore((s) => s.agents)
  const updateAgentStatus = useAgentStore((s) => s.updateAgentStatus)
  const updateAgentPosition = useAgentStore((s) => s.updateAgentPosition)
  const addFootprint = useAgentStore((s) => s.addFootprint)
  const moveAgentToFloor = useAgentStore((s) => s.moveAgentToFloor)
  const cycleRef = useRef<Record<string, number>>({})
  const transitionTimerRef = useRef<ReturnType<typeof setInterval>>(undefined)

  useEffect(() => {
    const interval = setInterval(() => {
      agents.forEach((agent) => {
        const currentCycle = (cycleRef.current[agent.id] || 0) % STATUS_CYCLE.length
        const newStatus = STATUS_CYCLE[currentCycle]
        cycleRef.current[agent.id] = currentCycle + 1

        updateAgentStatus(agent.id, newStatus)

        const newX = Math.max(5, Math.min(95, agent.position.x + (Math.random() - 0.5) * 15))
        const newY = Math.max(5, Math.min(95, agent.position.y + (Math.random() - 0.5) * 15))
        updateAgentPosition(agent.id, newX, newY)

        const footprint: AgentFootprint = {
          id: `${agent.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          agentId: agent.id,
          position: { x: newX, y: newY, floor: agent.currentFloor },
          timestamp: Date.now(),
          opacity: 1,
        }
        addFootprint(agent.id, footprint)
      })
    }, AGENT_UPDATE_INTERVAL)

    return () => clearInterval(interval)
  }, [agents, updateAgentStatus, updateAgentPosition, addFootprint])

  useEffect(() => {
    transitionTimerRef.current = setInterval(() => {
      const currentAgents = useAgentStore.getState().agents
      const allFloors = useFloorStore.getState().floors

      currentAgents.forEach((agent) => {
        if (Math.random() > 0.4) return

        const currentFloor = allFloors.find((f) => f.id === agent.currentFloor)
        if (!currentFloor || currentFloor.connections.length === 0) return

        const randomConnection =
          currentFloor.connections[
            Math.floor(Math.random() * currentFloor.connections.length)
          ]

        moveAgentToFloor(agent.id, randomConnection.targetFloorId, randomConnection.method)
      })
    }, FLOOR_TRANSITION_INTERVAL)

    return () => clearInterval(transitionTimerRef.current)
  }, [moveAgentToFloor])
}
