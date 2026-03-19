import { useCallback, useEffect, useRef, useState } from 'react'
import type { TimerDurations, TimerMode, TimerStatus, UseTimerResult } from '../types/timer.ts'
import { playNotificationTone } from '../utils/audio.ts'
import { useLocalStorage } from './useLocalStorage.ts'

const DEFAULT_DURATIONS: TimerDurations = {
  focus: 25,
  break: 5,
}

const TICK_INTERVAL_MS = 250

export function useTimer(): UseTimerResult {
  const [durations, setDurations] = useLocalStorage<TimerDurations>('pomodoro:durations', DEFAULT_DURATIONS)
  const [sessions, setSessions] = useLocalStorage<number>('pomodoro:sessions', 0)

  const [mode, setMode] = useState<TimerMode>('focus')
  const [status, setStatus] = useState<TimerStatus>('idle')
  const [remainingTime, setRemainingTime] = useState<number>(durations.focus * 60)

  const targetEndTimestampRef = useRef<number | null>(null)
  const remainingRef = useRef<number>(durations.focus * 60)
  const modeRef = useRef<TimerMode>('focus')
  const durationsRef = useRef<TimerDurations>(durations)

  const setRemaining = useCallback((nextRemaining: number) => {
    const safe = Math.max(0, nextRemaining)
    remainingRef.current = safe
    setRemainingTime(safe)
  }, [])

  const secondsForMode = useCallback((nextMode: TimerMode, sourceDurations: TimerDurations) => {
    return sourceDurations[nextMode] * 60
  }, [])

  useEffect(() => {
    durationsRef.current = durations
  }, [durations])

  const start = useCallback(() => {
    setStatus((currentStatus) => {
      if (currentStatus === 'running') {
        return currentStatus
      }

      targetEndTimestampRef.current = Date.now() + remainingRef.current * 1000
      return 'running'
    })
  }, [])

  const pause = useCallback(() => {
    setStatus((currentStatus) => {
      if (currentStatus !== 'running') {
        return currentStatus
      }

      const targetEnd = targetEndTimestampRef.current
      if (targetEnd !== null) {
        const nextRemaining = Math.ceil((targetEnd - Date.now()) / 1000)
        setRemaining(nextRemaining)
      }

      targetEndTimestampRef.current = null
      return 'paused'
    })
  }, [setRemaining])

  const reset = useCallback(() => {
    targetEndTimestampRef.current = null
    setStatus('idle')
    setRemaining(secondsForMode(modeRef.current, durationsRef.current))
  }, [secondsForMode, setRemaining])

  const updateDurations = useCallback((nextDurations: TimerDurations) => {
    setDurations(nextDurations)

    setStatus((currentStatus) => {
      if (currentStatus !== 'running') {
        targetEndTimestampRef.current = null
        setRemaining(secondsForMode(modeRef.current, nextDurations))
        return 'idle'
      }

      return currentStatus
    })
  }, [secondsForMode, setDurations, setRemaining])

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    if (status !== 'running') {
      return
    }

    const tick = () => {
      const targetEnd = targetEndTimestampRef.current
      if (targetEnd === null) {
        return
      }

      const millisecondsLeft = targetEnd - Date.now()
      if (millisecondsLeft > 0) {
        setRemaining(Math.ceil(millisecondsLeft / 1000))
        return
      }

      const completedMode = modeRef.current
      const nextMode: TimerMode = completedMode === 'focus' ? 'break' : 'focus'

      if (completedMode === 'focus') {
        setSessions((prev) => prev + 1)
      }

      playNotificationTone()

      const nextSeconds = secondsForMode(nextMode, durationsRef.current)
      modeRef.current = nextMode
      setMode(nextMode)
      setRemaining(nextSeconds)
      targetEndTimestampRef.current = Date.now() + nextSeconds * 1000
    }

    const intervalId = window.setInterval(tick, TICK_INTERVAL_MS)
    tick()

    return () => {
      window.clearInterval(intervalId)
    }
  }, [secondsForMode, setRemaining, setSessions, status])

  useEffect(() => {
    if (status !== 'running') {
      targetEndTimestampRef.current = null
    }
  }, [status])

  return {
    remainingTime,
    mode,
    status,
    sessions,
    durations,
    start,
    pause,
    reset,
    updateDurations,
  }
}
