import { describe, it, expect, beforeEach } from 'vitest'
import { useThemeStore } from '@/stores/theme-store'

describe('useThemeStore', () => {
  beforeEach(() => {
    useThemeStore.setState({ mode: 'dark' })
  })

  it('should initialize with dark mode', () => {
    expect(useThemeStore.getState().mode).toBe('dark')
  })

  it('should toggle from dark to light', () => {
    useThemeStore.getState().toggle()
    expect(useThemeStore.getState().mode).toBe('light')
  })

  it('should toggle from light to dark', () => {
    useThemeStore.setState({ mode: 'light' })
    useThemeStore.getState().toggle()
    expect(useThemeStore.getState().mode).toBe('dark')
  })

  it('should set mode directly', () => {
    useThemeStore.getState().setMode('light')
    expect(useThemeStore.getState().mode).toBe('light')

    useThemeStore.getState().setMode('dark')
    expect(useThemeStore.getState().mode).toBe('dark')
  })
})
