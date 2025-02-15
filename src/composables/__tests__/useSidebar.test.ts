import { describe, it, expect, beforeEach } from 'vitest'
import { useSidebar } from '../useSidebar'

describe('useSidebar', () => {
  beforeEach(() => {
    const { isCollapsed } = useSidebar()
    isCollapsed.value = false
  })

  it('should initialize with collapsed state as false', () => {
    const { isCollapsed } = useSidebar()
    expect(isCollapsed.value).toBe(false)
  })

  it('should toggle sidebar state when toggleSidebar is called', () => {
    const { isCollapsed, toggleSidebar } = useSidebar()

    expect(isCollapsed.value).toBe(false)

    toggleSidebar()
    expect(isCollapsed.value).toBe(true)

    toggleSidebar()
    expect(isCollapsed.value).toBe(false)
  })

  it('should maintain state across multiple instances', () => {
    const sidebar1 = useSidebar()
    const sidebar2 = useSidebar()

    expect(sidebar1.isCollapsed.value).toBe(sidebar2.isCollapsed.value)

    sidebar1.toggleSidebar()

    expect(sidebar1.isCollapsed.value).toBe(true)
    expect(sidebar2.isCollapsed.value).toBe(true)
  })

  it('should start collapsed and allow multiple toggles', () => {
    const { isCollapsed, toggleSidebar } = useSidebar()

    toggleSidebar()
    toggleSidebar()
    toggleSidebar()
    toggleSidebar()

    expect(isCollapsed.value).toBe(false)
  })
})
