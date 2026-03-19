import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ModeIndicator } from './ModeIndicator.tsx'

describe('ModeIndicator', () => {
  it('shows the correct mode and status labels', () => {
    const { rerender } = render(<ModeIndicator mode="focus" status="running" />)

    expect(screen.getByText('Focus Mode')).toBeInTheDocument()
    expect(screen.getByText('Running')).toBeInTheDocument()

    rerender(<ModeIndicator mode="break" status="paused" />)

    expect(screen.getByText('Break Mode')).toBeInTheDocument()
    expect(screen.getByText('Paused')).toBeInTheDocument()
  })
})
