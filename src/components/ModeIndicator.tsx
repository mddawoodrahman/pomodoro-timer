import { memo } from 'react'
import type { TimerMode, TimerStatus } from '../types/timer.ts'

type ModeIndicatorProps = {
	mode: TimerMode
	status: TimerStatus
}

const modeLabel: Record<TimerMode, string> = {
	focus: 'Focus',
	break: 'Break',
}

const statusLabel: Record<TimerStatus, string> = {
	idle: 'Idle',
	running: 'Running',
	paused: 'Paused',
}

export const ModeIndicator = memo(function ModeIndicator({ mode, status }: ModeIndicatorProps) {
	return (
		<div className="mode-indicator">
			<span className={`pill pill-${mode}`}>{modeLabel[mode]} Mode</span>
			<span className="pill pill-status">{statusLabel[status]}</span>
		</div>
	)
})
