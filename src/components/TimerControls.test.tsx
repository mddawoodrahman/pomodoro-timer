import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TimerControls } from './TimerControls.tsx'

describe('TimerControls', () => {
  it('triggers start, pause, and reset actions based on status', () => {
    const onStart = vi.fn()
    const onPause = vi.fn()
    const onReset = vi.fn()

    const { rerender } = render(
      <TimerControls
        status="idle"
        onStart={onStart}
        onPause={onPause}
        onReset={onReset}
      />,
    )

    const startButton = screen.getByRole('button', { name: 'Start' })
    const pauseButton = screen.getByRole('button', { name: 'Pause' })
    const resetButton = screen.getByRole('button', { name: 'Reset' })

    expect(startButton).toBeEnabled()
    expect(pauseButton).toBeDisabled()

    fireEvent.click(startButton)
    fireEvent.click(resetButton)

    expect(onStart).toHaveBeenCalledTimes(1)
    expect(onReset).toHaveBeenCalledTimes(1)

    rerender(
      <TimerControls
        status="running"
        onStart={onStart}
        onPause={onPause}
        onReset={onReset}
      />,
    )

    expect(startButton).toBeDisabled()
    expect(pauseButton).toBeEnabled()

    fireEvent.click(pauseButton)

    expect(onPause).toHaveBeenCalledTimes(1)
  })
})
