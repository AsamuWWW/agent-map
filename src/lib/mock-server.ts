import type { WebSocketMessage, AgentStatus } from '@/lib/types'

const STATUS_CYCLE: AgentStatus[] = ['idle', 'working', 'working', 'completed', 'working', 'idle']
const cycleMap = new Map<string, number>()

export function createMockServer() {
  let intervalId: ReturnType<typeof setInterval> | null = null
  const listeners = new Set<(msg: WebSocketMessage) => void>()

  function broadcast(msg: WebSocketMessage) {
    listeners.forEach((fn) => fn(msg))
  }

  function start(agentIds: string[]) {
    if (intervalId) return

    intervalId = setInterval(() => {
      agentIds.forEach((id) => {
        const current = (cycleMap.get(id) || 0) % STATUS_CYCLE.length
        const status = STATUS_CYCLE[current]
        cycleMap.set(id, current + 1)

        broadcast({
          type: 'agent_status',
          payload: { id, status },
          timestamp: Date.now(),
        })

        broadcast({
          type: 'floor_change',
          payload: {
            id,
            x: Math.max(5, Math.min(95, 50 + (Math.random() - 0.5) * 30)),
            y: Math.max(5, Math.min(95, 50 + (Math.random() - 0.5) * 30)),
            floor: id.includes('openclaw') ? 1 : 2,
          },
          timestamp: Date.now(),
        })
      })
    }, 2000)
  }

  function stop() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function subscribe(fn: (msg: WebSocketMessage) => void) {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  }

  return { start, stop, subscribe }
}
