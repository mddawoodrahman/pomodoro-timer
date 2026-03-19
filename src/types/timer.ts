export type TimerMode = 'focus' | 'break'

export type TimerStatus = 'idle' | 'running' | 'paused'

export type TimerDurations = {
  focus: number
  break: number
}

export type TimerState = {
  remainingTime: number
  mode: TimerMode
  status: TimerStatus
  sessions: number
  durations: TimerDurations
}

export type UseTimerResult = TimerState & {
  start: () => void
  pause: () => void
  reset: () => void
  updateDurations: (durations: TimerDurations) => void
}
