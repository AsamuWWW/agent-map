'use client'

import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { useAgentStore } from '@/stores/agent-store'
import type { WebSocketMessage, AgentStatus } from '@/lib/types'
import { WS_RECONNECT_DELAY, WS_MAX_RECONNECT_ATTEMPTS } from '@/lib/constants'

export function useWebSocket(url: string) {
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectAttempts = useRef(0)
  const reconnectTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const connectRef = useRef<() => void>(() => {})
  const [isConnected, setIsConnected] = useState(false)
  const updateAgentStatus = useAgentStore((s) => s.updateAgentStatus)
  const updateAgentPosition = useAgentStore((s) => s.updateAgentPosition)
  const updateAgent = useAgentStore((s) => s.updateAgent)

  useLayoutEffect(() => {
    connectRef.current = () => {
      if (wsRef.current?.readyState === WebSocket.OPEN) return

      const ws = new WebSocket(url)
      wsRef.current = ws

      ws.onopen = () => {
        reconnectAttempts.current = 0
        setIsConnected(true)
      }

      ws.onmessage = (event) => {
        const message: WebSocketMessage = JSON.parse(event.data)

        switch (message.type) {
          case 'agent_update': {
            const payload = message.payload as {
              id: string
              updates: Record<string, unknown>
            }
            updateAgent(payload.id, payload.updates as Record<string, never>)
            break
          }
          case 'agent_status': {
            const payload = message.payload as { id: string; status: AgentStatus }
            updateAgentStatus(payload.id, payload.status)
            break
          }
          case 'floor_change': {
            const payload = message.payload as {
              id: string
              x: number
              y: number
              floor: number
            }
            updateAgentPosition(payload.id, payload.x, payload.y)
            break
          }
        }
      }

      ws.onclose = () => {
        setIsConnected(false)
        if (reconnectAttempts.current < WS_MAX_RECONNECT_ATTEMPTS) {
          reconnectAttempts.current++
          reconnectTimer.current = setTimeout(() => {
            connectRef.current()
          }, WS_RECONNECT_DELAY)
        }
      }

      ws.onerror = () => {
        ws.close()
      }
    }
  }, [url, updateAgent, updateAgentStatus, updateAgentPosition])

  useEffect(() => {
    connectRef.current()
    return () => {
      clearTimeout(reconnectTimer.current)
      wsRef.current?.close()
    }
  }, [url])

  return {
    send: (message: WebSocketMessage) => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify(message))
      }
    },
    isConnected,
  }
}
