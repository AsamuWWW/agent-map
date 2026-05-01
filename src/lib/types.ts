export type AgentStatus = 'idle' | 'working' | 'completed' | 'error' | 'waiting'

export type AgentType = 'openclaw' | 'hermes'

export type NavigationMethod = 'staircase' | 'floo_network' | 'portkey' | 'elevator'

export type FloorTaskCategory =
  | 'data_collection'
  | 'task_orchestration'
  | 'data_analysis'
  | 'knowledge_retrieval'
  | 'model_inference'
  | 'dynamic_task'
  | 'monitor_control'

export interface AgentPosition {
  x: number
  y: number
  floor: number
}

export interface AgentFootprint {
  id: string
  agentId: string
  position: AgentPosition
  timestamp: number
  opacity: number
}

export interface AgentIO {
  input: string
  output: string
  timestamp: number
}

export interface FloorTask {
  id: string
  floorId: number
  category: FloorTaskCategory
  name: string
  description: string
  assignedAgentId: string | null
  status: 'pending' | 'in_progress' | 'completed' | 'failed'
  createdAt: number
  completedAt: number | null
}

export interface FloorTransition {
  agentId: string
  fromFloor: number
  toFloor: number
  method: NavigationMethod
  timestamp: number
}

export interface AgentInfo {
  id: string
  name: string
  type: AgentType
  status: AgentStatus
  avatar: string
  currentFloor: number
  position: AgentPosition
  footprints: AgentFootprint[]
  recentIO: AgentIO[]
  taskDescription: string
  progress: number
  lastActive: number
  floorHistory: FloorTransition[]
  assignedTasks: string[]
}

export interface FloorConnection {
  targetFloorId: number
  method: NavigationMethod
  label: string
  icon: string
}

export interface FloorConfig {
  id: number
  name: string
  subtitle: string
  description: string
  category: FloorTaskCategory
  agents: string[]
  theme: {
    primary: string
    secondary: string
    accent: string
    glow: string
  }
  connections: FloorConnection[]
  tasks: FloorTask[]
  icon: string
}

export interface WebSocketMessage {
  type: 'agent_update' | 'agent_status' | 'floor_change' | 'heartbeat' | 'task_update' | 'floor_transition'
  payload: unknown
  timestamp: number
}

export type ThemeMode = 'dark' | 'light'
