import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { IOViewer } from '@/components/panel/io-viewer'
import type { AgentIO } from '@/lib/types'

describe('IOViewer', () => {
  const mockIO: AgentIO[] = [
    {
      input: 'Test input message',
      output: 'Test output message',
      timestamp: Date.now(),
    },
  ]

  it('should render input and output', () => {
    render(<IOViewer recentIO={mockIO} />)
    expect(screen.getByText('Test input message')).toBeInTheDocument()
    expect(screen.getByText('Test output message')).toBeInTheDocument()
  })

  it('should render section header', () => {
    render(<IOViewer recentIO={mockIO} />)
    expect(screen.getByText('Recent I/O')).toBeInTheDocument()
  })

  it('should render empty state without errors', () => {
    const { container } = render(<IOViewer recentIO={[]} />)
    expect(container.querySelector('h4')).toBeInTheDocument()
  })
})
