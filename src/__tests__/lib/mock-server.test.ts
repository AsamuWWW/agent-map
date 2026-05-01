import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createMockServer } from '@/lib/mock-server'
import type { WebSocketMessage } from '@/lib/types'

describe('createMockServer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  it('should broadcast messages to subscribers', () => {
    const server = createMockServer()
    const listener = vi.fn()

    server.subscribe(listener)
    server.start(['agent-1'])

    vi.advanceTimersByTime(2000)

    expect(listener).toHaveBeenCalled()
    const call: WebSocketMessage = listener.mock.calls[0][0]
    expect(call.type).toBe('agent_status')
    expect(call.payload).toHaveProperty('id', 'agent-1')
    expect(call.payload).toHaveProperty('status')

    server.stop()
  })

  it('should stop broadcasting after stop', () => {
    const server = createMockServer()
    const listener = vi.fn()

    server.subscribe(listener)
    server.start(['agent-1'])
    server.stop()

    vi.advanceTimersByTime(10000)

    const initialCalls = listener.mock.calls.length
    vi.advanceTimersByTime(10000)
    expect(listener.mock.calls.length).toBe(initialCalls)
  })

  it('should unsubscribe correctly', () => {
    const server = createMockServer()
    const listener = vi.fn()

    const unsubscribe = server.subscribe(listener)
    unsubscribe()
    server.start(['agent-1'])

    vi.advanceTimersByTime(2000)
    expect(listener).not.toHaveBeenCalled()

    server.stop()
  })

  it('should cycle through statuses', () => {
    const server = createMockServer()
    const listener = vi.fn()

    server.subscribe(listener)
    server.start(['agent-1'])

    vi.advanceTimersByTime(2000)
    const firstStatus = (listener.mock.calls[0][0] as WebSocketMessage).payload as { status: string }

    vi.advanceTimersByTime(2000)
    const secondStatus = (listener.mock.calls[2][0] as WebSocketMessage).payload as { status: string }

    expect(firstStatus.status).not.toBe(secondStatus.status)

    server.stop()
  })
})
