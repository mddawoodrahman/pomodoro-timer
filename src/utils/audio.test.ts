import { afterEach, describe, expect, it, vi } from 'vitest'
import { playNotificationTone } from './audio.ts'

type OscillatorLike = {
  type: string
  frequency: {
    setValueAtTime: ReturnType<typeof vi.fn>
  }
  connect: ReturnType<typeof vi.fn>
  start: ReturnType<typeof vi.fn>
  stop: ReturnType<typeof vi.fn>
  onended: null | (() => void)
}

type GainLike = {
  gain: {
    setValueAtTime: ReturnType<typeof vi.fn>
    exponentialRampToValueAtTime: ReturnType<typeof vi.fn>
  }
  connect: ReturnType<typeof vi.fn>
}

describe('playNotificationTone', () => {
  const originalAudioContext = (window as typeof window & { AudioContext?: unknown }).AudioContext

  const setAudioContext = (value: unknown) => {
    Object.defineProperty(window, 'AudioContext', {
      value,
      writable: true,
      configurable: true,
    })
  }

  afterEach(() => {
    setAudioContext(originalAudioContext)
  })

  it('creates and plays a tone when AudioContext is available', () => {
    const oscillator: OscillatorLike = {
      type: 'sine',
      frequency: {
        setValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      onended: null,
    }

    const gain: GainLike = {
      gain: {
        setValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
    }

    const close = vi.fn()
    const context = {
      currentTime: 1,
      destination: {},
      createOscillator: vi.fn(() => oscillator),
      createGain: vi.fn(() => gain),
      close,
    }

    const AudioContextMock = vi.fn(function AudioContextMock() {
      return context
    })
    setAudioContext(AudioContextMock)

    playNotificationTone()

    expect(AudioContextMock).toHaveBeenCalledTimes(1)
    expect(context.createOscillator).toHaveBeenCalledTimes(1)
    expect(context.createGain).toHaveBeenCalledTimes(1)
    expect(oscillator.frequency.setValueAtTime).toHaveBeenCalledWith(880, 1)
    expect(oscillator.start).toHaveBeenCalledTimes(1)
    expect(oscillator.stop).toHaveBeenCalledWith(1.24)

    if (oscillator.onended) {
      oscillator.onended()
    }

    expect(close).toHaveBeenCalledTimes(1)
  })

  it('fails gracefully when AudioContext is missing', () => {
    setAudioContext(undefined)

    expect(() => playNotificationTone()).not.toThrow()
  })

  it('fails gracefully when audio creation throws', () => {
    const AudioContextMock = vi.fn(function AudioContextMock() {
      return {
        createOscillator: () => {
          throw new Error('Audio unavailable')
        },
      }
    })

    setAudioContext(AudioContextMock)

    expect(() => playNotificationTone()).not.toThrow()
  })
})
