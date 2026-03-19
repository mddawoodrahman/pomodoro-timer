import { memo } from 'react'
import type { TimerStatus } from '../types/timer.ts'

type TimerControlsProps = {
	status: TimerStatus
	onStart: () => void
	onPause: () => void
	onReset: () => void
}

export const TimerControls = memo(function TimerControls({
	status,
	onStart,
	onPause,
	onReset,
}: TimerControlsProps) {
	const isRunning = status === 'running'

	return (
		<div className="timer-controls" aria-label="Timer controls">
			<button type="button" className="btn btn-primary" onClick={onStart} disabled={isRunning}>
				Start
			</button>
			<button type="button" className="btn btn-secondary" onClick={onPause} disabled={!isRunning}>
				Pause
			</button>
			<button type="button" className="btn btn-ghost" onClick={onReset}>
				Reset
			</button>
		</div>
	)
})
