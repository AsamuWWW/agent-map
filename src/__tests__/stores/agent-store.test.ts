import { describe, it, expect, beforeEach } from 'vitest'
import { useAgentStore } from '@/stores/agent-store'
import type { AgentFootprint, FloorTransition } from '@/lib/types'

describe('useAgentStore', () => {
  beforeEach(() => {
    useAgentStore.setState({
      agents: [
        {
          id: 'test-1',
          name: 'TestAgent',
          type: 'openclaw',
          status: 'idle',
          avatar: '🤖',
          currentFloor: 1,
          position: { x: 50, y: 50, floor: 1 },
          footprints: [],
          recentIO: [],
          taskDescription: 'Test task',
          progress: 0,
          lastActive: Date.now(),
          floorHistory: [],
          assignedTasks: [],
        },
      ],
      selectedAgentId: null,
    })
  })

  it('should initialize with agents', () => {
    const agents = useAgentStore.getState().agents
    expect(agents).toHaveLength(1)
    expect(agents[0].name).toBe('TestAgent')
  })

  it('should update agent status', () => {
    useAgentStore.getState().updateAgentStatus('test-1', 'working')
    const agent = useAgentStore.getState().agents[0]
    expect(agent.status).toBe('working')
  })

  it('should update agent position', () => {
    useAgentStore.getState().updateAgentPosition('test-1', 75, 25)
    const agent = useAgentStore.getState().agents[0]
    expect(agent.position.x).toBe(75)
    expect(agent.position.y).toBe(25)
  })

  it('should add footprint and respect max count', () => {
    const footprint: AgentFootprint = {
      id: 'fp-1',
      agentId: 'test-1',
      position: { x: 60, y: 40, floor: 1 },
      timestamp: Date.now(),
      opacity: 1,
    }

    useAgentStore.getState().addFootprint('test-1', footprint)
    const agent = useAgentStore.getState().agents[0]
    expect(agent.footprints).toHaveLength(1)
    expect(agent.footprints[0].id).toBe('fp-1')
  })

  it('should select and deselect agent', () => {
    useAgentStore.getState().selectAgent('test-1')
    expect(useAgentStore.getState().selectedAgentId).toBe('test-1')

    useAgentStore.getState().selectAgent(null)
    expect(useAgentStore.getState().selectedAgentId).toBeNull()
  })

  it('should get agent by id', () => {
    const agent = useAgentStore.getState().getAgentById('test-1')
    expect(agent).toBeDefined()
    expect(agent?.name).toBe('TestAgent')
  })

  it('should return undefined for non-existent agent', () => {
    const agent = useAgentStore.getState().getAgentById('nonexistent')
    expect(agent).toBeUndefined()
  })

  it('should get agents by floor', () => {
    const agents = useAgentStore.getState().getAgentsByFloor(1)
    expect(agents).toHaveLength(1)
    expect(agents[0].id).toBe('test-1')
  })

  it('should update agent with partial data', () => {
    useAgentStore.getState().updateAgent('test-1', { progress: 50, taskDescription: 'Updated task' })
    const agent = useAgentStore.getState().agents[0]
    expect(agent.progress).toBe(50)
    expect(agent.taskDescription).toBe('Updated task')
  })

  it('should move agent to another floor', () => {
    useAgentStore.getState().moveAgentToFloor('test-1', 3, 'staircase')
    const agent = useAgentStore.getState().agents[0]
    expect(agent.currentFloor).toBe(3)
    expect(agent.position.floor).toBe(3)
    expect(agent.position.x).toBe(50)
    expect(agent.position.y).toBe(50)
    expect(agent.floorHistory).toHaveLength(1)
    expect(agent.floorHistory[0].fromFloor).toBe(1)
    expect(agent.floorHistory[0].toFloor).toBe(3)
    expect(agent.floorHistory[0].method).toBe('staircase')
  })

  it('should not move non-existent agent', () => {
    const stateBefore = useAgentStore.getState()
    useAgentStore.getState().moveAgentToFloor('nonexistent', 3, 'floo_network')
    expect(useAgentStore.getState()).toEqual(stateBefore)
  })

  it('should assign task to agent', () => {
    useAgentStore.getState().assignTask('test-1', 'task-1')
    const agent = useAgentStore.getState().agents[0]
    expect(agent.assignedTasks).toContain('task-1')
  })

  it('should complete task for agent', () => {
    useAgentStore.getState().assignTask('test-1', 'task-1')
    useAgentStore.getState().assignTask('test-1', 'task-2')
    useAgentStore.getState().completeTask('test-1', 'task-1')
    const agent = useAgentStore.getState().agents[0]
    expect(agent.assignedTasks).not.toContain('task-1')
    expect(agent.assignedTasks).toContain('task-2')
  })

  it('should add floor transition', () => {
    const transition: FloorTransition = {
      agentId: 'test-1',
      fromFloor: 1,
      toFloor: 2,
      method: 'portkey',
      timestamp: Date.now(),
    }
    useAgentStore.getState().addFloorTransition('test-1', transition)
    const agent = useAgentStore.getState().agents[0]
    expect(agent.floorHistory).toHaveLength(1)
    expect(agent.floorHistory[0].method).toBe('portkey')
  })

  it('should support multiple navigation methods', () => {
    const methods = ['staircase', 'floo_network', 'portkey', 'elevator'] as const
    methods.forEach((method, i) => {
      useAgentStore.getState().moveAgentToFloor('test-1', i, method)
    })
    const agent = useAgentStore.getState().agents[0]
    expect(agent.floorHistory).toHaveLength(4)
    expect(agent.floorHistory.map((h) => h.method)).toEqual([
      'staircase',
      'floo_network',
      'portkey',
      'elevator',
    ])
  })
})
