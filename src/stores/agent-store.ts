import { create } from 'zustand'
import type { AgentInfo, AgentStatus, AgentFootprint, FloorTransition, NavigationMethod } from '@/lib/types'
import { MOCK_AGENTS, FOOTPRINT_MAX_COUNT } from '@/lib/constants'

interface AgentStore {
  agents: AgentInfo[]
  selectedAgentId: string | null
  setAgents: (agents: AgentInfo[]) => void
  updateAgent: (id: string, updates: Partial<AgentInfo>) => void
  updateAgentStatus: (id: string, status: AgentStatus) => void
  updateAgentPosition: (id: string, x: number, y: number) => void
  addFootprint: (agentId: string, footprint: AgentFootprint) => void
  selectAgent: (id: string | null) => void
  getAgentById: (id: string) => AgentInfo | undefined
  getAgentsByFloor: (floor: number) => AgentInfo[]
  moveAgentToFloor: (agentId: string, targetFloor: number, method: NavigationMethod) => void
  assignTask: (agentId: string, taskId: string) => void
  completeTask: (agentId: string, taskId: string) => void
  addFloorTransition: (agentId: string, transition: FloorTransition) => void
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: MOCK_AGENTS,
  selectedAgentId: null,

  setAgents: (agents) => set({ agents }),

  updateAgent: (id, updates) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, ...updates, lastActive: Date.now() } : a
      ),
    })),

  updateAgentStatus: (id, status) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, status, lastActive: Date.now() } : a
      ),
    })),

  updateAgentPosition: (id, x, y) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id
          ? {
              ...a,
              position: { ...a.position, x, y },
              lastActive: Date.now(),
            }
          : a
      ),
    })),

  addFootprint: (agentId, footprint) =>
    set((state) => ({
      agents: state.agents.map((a) => {
        if (a.id !== agentId) return a
        const footprints = [...a.footprints, footprint]
        if (footprints.length > FOOTPRINT_MAX_COUNT) {
          footprints.splice(0, footprints.length - FOOTPRINT_MAX_COUNT)
        }
        return { ...a, footprints }
      }),
    })),

  selectAgent: (id) => set({ selectedAgentId: id }),

  getAgentById: (id) => get().agents.find((a) => a.id === id),

  getAgentsByFloor: (floor) => get().agents.filter((a) => a.currentFloor === floor),

  moveAgentToFloor: (agentId, targetFloor, method) =>
    set((state) => {
      const agent = state.agents.find((a) => a.id === agentId)
      if (!agent) return state

      const transition: FloorTransition = {
        agentId,
        fromFloor: agent.currentFloor,
        toFloor: targetFloor,
        method,
        timestamp: Date.now(),
      }

      return {
        agents: state.agents.map((a) =>
          a.id === agentId
            ? {
                ...a,
                currentFloor: targetFloor,
                position: { x: 50, y: 50, floor: targetFloor },
                floorHistory: [...a.floorHistory, transition],
                lastActive: Date.now(),
              }
            : a
        ),
      }
    }),

  assignTask: (agentId, taskId) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId
          ? {
              ...a,
              assignedTasks: [...a.assignedTasks, taskId],
              lastActive: Date.now(),
            }
          : a
      ),
    })),

  completeTask: (agentId, taskId) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId
          ? {
              ...a,
              assignedTasks: a.assignedTasks.filter((t) => t !== taskId),
              lastActive: Date.now(),
            }
          : a
      ),
    })),

  addFloorTransition: (agentId, transition) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId
          ? {
              ...a,
              floorHistory: [...a.floorHistory, transition],
            }
          : a
      ),
    })),
}))
