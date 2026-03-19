import { memo } from 'react'
import { formatTime } from '../utils/time.ts'

type TimerDisplayProps = {
  seconds: number
}

export const TimerDisplay = memo(function TimerDisplay({ seconds }: TimerDisplayProps) {
  return (
    <p className="timer-display" role="timer" aria-atomic="true">
      {formatTime(seconds)}
    </p>
  )
})