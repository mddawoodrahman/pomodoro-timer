import { memo, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { TimerDurations } from '../types/timer.ts'

type SettingPanelProps = {
	durations: TimerDurations
	isRunning: boolean
	onSave: (durations: TimerDurations) => void
}

const MIN_DURATION = 1
const MAX_DURATION = 120

export const SettingPanel = memo(function SettingPanel({
	durations,
	isRunning,
	onSave,
}: SettingPanelProps) {
	const [focusMinutes, setFocusMinutes] = useState<number>(durations.focus)
	const [breakMinutes, setBreakMinutes] = useState<number>(durations.break)

	useEffect(() => {
		setFocusMinutes(durations.focus)
		setBreakMinutes(durations.break)
	}, [durations])

	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		onSave({
			focus: Math.min(MAX_DURATION, Math.max(MIN_DURATION, Math.round(focusMinutes))),
			break: Math.min(MAX_DURATION, Math.max(MIN_DURATION, Math.round(breakMinutes))),
		})
	}

	return (
		<form className="settings-panel" onSubmit={onSubmit}>
			<h2>Settings</h2>
			<div className="settings-grid">
				<label>
					Focus (min)
					<input
						type="number"
						min={MIN_DURATION}
						max={MAX_DURATION}
						value={focusMinutes}
						onChange={(event) => setFocusMinutes(Number(event.target.value))}
						disabled={isRunning}
					/>
				</label>

				<label>
					Break (min)
					<input
						type="number"
						min={MIN_DURATION}
						max={MAX_DURATION}
						value={breakMinutes}
						onChange={(event) => setBreakMinutes(Number(event.target.value))}
						disabled={isRunning}
					/>
				</label>
			</div>

			<button type="submit" className="btn btn-secondary" disabled={isRunning}>
				Save Durations
			</button>
		</form>
	)
})
