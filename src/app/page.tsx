'use client'

import { Header } from '@/components/layout/header'
import { FloorMap } from '@/components/map/floor-map'
import { AgentDetailPanel } from '@/components/panel/agent-detail-panel'
import { FloorScene } from '@/components/three/floor-scene'
import { useAgentData } from '@/hooks/use-agent-data'

export default function Home() {
  useAgentData()

  return (
    <div className="relative h-full w-full bg-[#0a0a0f] overflow-hidden">
      <FloorScene />
      <Header />
      <FloorMap />
      <AgentDetailPanel />
    </div>
  )
}
