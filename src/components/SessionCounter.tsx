import { memo } from 'react'

type SessionCounterProps = {
	count: number
}

export const SessionCounter = memo(function SessionCounter({ count }: SessionCounterProps) {
	return (
		<p className="session-counter" aria-label="Completed focus sessions">
			Completed sessions: <strong>{count}</strong>
		</p>
	)
})
