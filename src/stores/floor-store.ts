import { create } from 'zustand'
import { FLOORS } from '@/lib/constants'
import type { FloorConfig, FloorTask, NavigationMethod, FloorTransition } from '@/lib/types'

interface FloorStore {
  floors: FloorConfig[]
  activeFloorId: number
  transitions: FloorTransition[]
  setActiveFloor: (id: number) => void
  getActiveFloor: () => FloorConfig | undefined
  getFloorById: (id: number) => FloorConfig | undefined
  getAvailableConnections: () => FloorConfig['connections']
  navigateToFloor: (targetFloorId: number, method: NavigationMethod, agentId?: string) => void
  addTransition: (transition: FloorTransition) => void
  updateTask: (floorId: number, taskId: string, updates: Partial<FloorTask>) => void
  getTasksByFloor: (floorId: number) => FloorTask[]
  getPendingTasks: () => FloorTask[]
  getAgentTransitions: (agentId: string) => FloorTransition[]
}

export const useFloorStore = create<FloorStore>((set, get) => ({
  floors: FLOORS,
  activeFloorId: 1,
  transitions: [],

  setActiveFloor: (id) => set({ activeFloorId: id }),

  getActiveFloor: () => get().floors.find((f) => f.id === get().activeFloorId),

  getFloorById: (id) => get().floors.find((f) => f.id === id),

  getAvailableConnections: () => {
    const active = get().getActiveFloor()
    return active?.connections ?? []
  },

  navigateToFloor: (targetFloorId, method, agentId) => {
    const currentFloorId = get().activeFloorId
    set({ activeFloorId: targetFloorId })

    if (agentId) {
      const transition: FloorTransition = {
        agentId,
        fromFloor: currentFloorId,
        toFloor: targetFloorId,
        method,
        timestamp: Date.now(),
      }
      set((state) => ({
        transitions: [...state.transitions, transition],
      }))
    }
  },

  addTransition: (transition) =>
    set((state) => ({
      transitions: [...state.transitions, transition],
    })),

  updateTask: (floorId, taskId, updates) =>
    set((state) => ({
      floors: state.floors.map((f) => {
        if (f.id !== floorId) return f
        return {
          ...f,
          tasks: f.tasks.map((t) =>
            t.id === taskId ? { ...t, ...updates } : t
          ),
        }
      }),
    })),

  getTasksByFloor: (floorId) => {
    const floor = get().floors.find((f) => f.id === floorId)
    return floor?.tasks ?? []
  },

  getPendingTasks: () =>
    get().floors.flatMap((f) => f.tasks.filter((t) => t.status === 'pending')),

  getAgentTransitions: (agentId) =>
    get().transitions.filter((t) => t.agentId === agentId),
}))
