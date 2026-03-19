import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SessionCounter } from './SessionCounter.tsx'

describe('SessionCounter', () => {
  it('updates and renders the session count', () => {
    const { rerender } = render(<SessionCounter count={1} />)

    expect(screen.getByText('1')).toBeInTheDocument()

    rerender(<SessionCounter count={3} />)

    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
