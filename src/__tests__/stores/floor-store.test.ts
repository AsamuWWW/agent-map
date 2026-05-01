import { describe, it, expect, beforeEach } from 'vitest'
import { useFloorStore } from '@/stores/floor-store'
import type { FloorTransition } from '@/lib/types'

describe('useFloorStore', () => {
  beforeEach(() => {
    useFloorStore.setState({ activeFloorId: 1, transitions: [] })
  })

  it('should initialize with active floor 1', () => {
    expect(useFloorStore.getState().activeFloorId).toBe(1)
  })

  it('should switch active floor', () => {
    useFloorStore.getState().setActiveFloor(2)
    expect(useFloorStore.getState().activeFloorId).toBe(2)
  })

  it('should get active floor config', () => {
    const floor = useFloorStore.getState().getActiveFloor()
    expect(floor).toBeDefined()
    expect(floor?.id).toBe(1)
    expect(floor?.name).toBe('Entrance Hall')
  })

  it('should get floor by id', () => {
    const floor = useFloorStore.getState().getFloorById(2)
    expect(floor).toBeDefined()
    expect(floor?.name).toBe('Great Hall')
  })

  it('should return undefined for invalid floor id', () => {
    const floor = useFloorStore.getState().getFloorById(99)
    expect(floor).toBeUndefined()
  })

  it('should have correct floor themes', () => {
    const floor0 = useFloorStore.getState().getFloorById(0)
    const floor2 = useFloorStore.getState().getFloorById(2)
    expect(floor0?.theme.accent).toBe('#4ade80')
    expect(floor2?.theme.accent).toBe('#f97316')
  })

  it('should have 7 floors total', () => {
    const floors = useFloorStore.getState().floors
    expect(floors).toHaveLength(7)
  })

  it('should get available connections for active floor', () => {
    useFloorStore.setState({ activeFloorId: 1 })
    const connections = useFloorStore.getState().getAvailableConnections()
    expect(connections.length).toBeGreaterThan(0)
    expect(connections.every((c) => c.targetFloorId !== 1)).toBe(true)
  })

  it('should navigate to floor and record transition', () => {
    useFloorStore.getState().navigateToFloor(3, 'staircase', 'agent-1')
    expect(useFloorStore.getState().activeFloorId).toBe(3)
    expect(useFloorStore.getState().transitions).toHaveLength(1)
    expect(useFloorStore.getState().transitions[0].fromFloor).toBe(1)
    expect(useFloorStore.getState().transitions[0].toFloor).toBe(3)
    expect(useFloorStore.getState().transitions[0].method).toBe('staircase')
  })

  it('should navigate without recording transition when no agentId', () => {
    useFloorStore.getState().navigateToFloor(4, 'floo_network')
    expect(useFloorStore.getState().activeFloorId).toBe(4)
    expect(useFloorStore.getState().transitions).toHaveLength(0)
  })

  it('should add transition manually', () => {
    const transition: FloorTransition = {
      agentId: 'agent-1',
      fromFloor: 2,
      toFloor: 5,
      method: 'portkey',
      timestamp: Date.now(),
    }
    useFloorStore.getState().addTransition(transition)
    expect(useFloorStore.getState().transitions).toHaveLength(1)
  })

  it('should update task status', () => {
    useFloorStore.getState().updateTask(0, 'task-d-1', {
      status: 'completed',
      completedAt: Date.now(),
    })
    const tasks = useFloorStore.getState().getTasksByFloor(0)
    const updated = tasks.find((t) => t.id === 'task-d-1')
    expect(updated?.status).toBe('completed')
    expect(updated?.completedAt).not.toBeNull()
  })

  it('should get tasks by floor', () => {
    const tasks = useFloorStore.getState().getTasksByFloor(0)
    expect(tasks.length).toBeGreaterThan(0)
    expect(tasks.every((t) => t.floorId === 0)).toBe(true)
  })

  it('should get pending tasks across all floors', () => {
    const pending = useFloorStore.getState().getPendingTasks()
    expect(pending.length).toBeGreaterThan(0)
    expect(pending.every((t) => t.status === 'pending')).toBe(true)
  })

  it('should get agent transitions', () => {
    useFloorStore.getState().navigateToFloor(2, 'staircase', 'agent-1')
    useFloorStore.getState().navigateToFloor(3, 'floo_network', 'agent-1')
    useFloorStore.getState().navigateToFloor(4, 'portkey', 'agent-2')

    const agent1Transitions = useFloorStore.getState().getAgentTransitions('agent-1')
    expect(agent1Transitions).toHaveLength(2)

    const agent2Transitions = useFloorStore.getState().getAgentTransitions('agent-2')
    expect(agent2Transitions).toHaveLength(1)
  })

  it('should have connections with valid target floors', () => {
    const allFloors = useFloorStore.getState().floors
    allFloors.forEach((floor) => {
      floor.connections.forEach((conn) => {
        const target = useFloorStore.getState().getFloorById(conn.targetFloorId)
        expect(target).toBeDefined()
      })
    })
  })

  it('should have tasks with valid categories', () => {
    const allFloors = useFloorStore.getState().floors
    allFloors.forEach((floor) => {
      floor.tasks.forEach((task) => {
        expect(task.category).toBe(floor.category)
      })
    })
  })
})
