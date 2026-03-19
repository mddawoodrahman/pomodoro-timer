import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TimerDisplay } from './TimerDisplay.tsx'

describe('TimerDisplay', () => {
  it('renders MM:SS correctly', () => {
    render(<TimerDisplay seconds={65} />)

    expect(screen.getByRole('timer')).toHaveTextContent('01:05')
  })
})
