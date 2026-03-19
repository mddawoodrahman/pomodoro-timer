import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTimer } from './useTimer.ts'
import { playNotificationTone } from '../utils/audio.ts'

vi.mock('../utils/audio.ts', () => ({
  playNotificationTone: vi.fn(),
}))

describe('useTimer', () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.clearAllMocks()
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-03-19T00:00:00.000Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('supports start, pause, and reset flow', () => {
    const { result } = renderHook(() => useTimer())

    expect(result.current.status).toBe('idle')
    expect(result.current.remainingTime).toBe(1500)

    act(() => {
      result.current.start()
    })

    expect(result.current.status).toBe('running')

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(result.current.remainingTime).toBe(1498)

    act(() => {
      result.current.pause()
    })

    expect(result.current.status).toBe('paused')
    const pausedTime = result.current.remainingTime

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(result.current.remainingTime).toBe(pausedTime)

    act(() => {
      result.current.reset()
    })

    expect(result.current.status).toBe('idle')
    expect(result.current.remainingTime).toBe(1500)
  })

  it('counts down while running', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      result.current.start()
      vi.advanceTimersByTime(5000)
    })

    expect(result.current.status).toBe('running')
    expect(result.current.remainingTime).toBe(1495)
  })

  it('switches from focus to break and increments sessions', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      result.current.updateDurations({ focus: 0, break: 0 })
      result.current.start()
    })

    expect(result.current.mode).toBe('break')
    expect(result.current.sessions).toBe(1)

    act(() => {
      vi.advanceTimersByTime(250)
    })

    expect(result.current.mode).toBe('focus')
    expect(result.current.sessions).toBe(1)
    expect(playNotificationTone).toHaveBeenCalled()
  })

  it('handles rapid toggling without producing negative time', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      for (let i = 0; i < 5; i += 1) {
        result.current.start()
        result.current.pause()
      }
    })

    expect(result.current.status).toBe('paused')
    expect(result.current.remainingTime).toBeGreaterThanOrEqual(0)

    act(() => {
      result.current.start()
      vi.advanceTimersByTime(250)
      result.current.pause()
    })

    expect(result.current.remainingTime).toBeGreaterThanOrEqual(0)
  })

  it('handles zero duration edge case', () => {
    const { result } = renderHook(() => useTimer())

    act(() => {
      result.current.updateDurations({ focus: 0, break: 0 })
      result.current.start()
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.status).toBe('running')
    expect(result.current.remainingTime).toBe(0)
    expect(result.current.sessions).toBeGreaterThan(0)
  })
})
