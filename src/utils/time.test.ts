import { describe, expect, it } from 'vitest'
import { formatTime } from './time.ts'

describe('formatTime', () => {
  it('formats whole minutes and seconds', () => {
    expect(formatTime(0)).toBe('00:00')
    expect(formatTime(65)).toBe('01:05')
    expect(formatTime(3599)).toBe('59:59')
  })

  it('guards against negative input', () => {
    expect(formatTime(-5)).toBe('00:00')
  })
})
