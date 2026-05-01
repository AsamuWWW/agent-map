import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatusBadge } from '@/components/panel/status-badge'

describe('StatusBadge', () => {
  it('should render idle status', () => {
    render(<StatusBadge status="idle" />)
    expect(screen.getByText('IDLE')).toBeInTheDocument()
  })

  it('should render working status', () => {
    render(<StatusBadge status="working" />)
    expect(screen.getByText('WORKING')).toBeInTheDocument()
  })

  it('should render completed status', () => {
    render(<StatusBadge status="completed" />)
    expect(screen.getByText('DONE')).toBeInTheDocument()
  })

  it('should render error status', () => {
    render(<StatusBadge status="error" />)
    expect(screen.getByText('ERROR')).toBeInTheDocument()
  })

  it('should render waiting status', () => {
    render(<StatusBadge status="waiting" />)
    expect(screen.getByText('WAITING')).toBeInTheDocument()
  })
})
