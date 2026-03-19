import { useEffect } from 'react'
import './App.css'
import { ModeIndicator } from './components/ModeIndicator'
import { SessionCounter } from './components/SessionCounter'
import { SettingPanel } from './components/SettingPanel'
import { TimerControls } from './components/TimerControls'
import { TimerDisplay } from './components/TimerDisplay'
import { useLocalStorage } from './hooks/useLocalStorage.ts'
import { useTimer } from './hooks/useTimer.ts'
import { isEditableElement } from './utils/dom.ts'

type Theme = 'light' | 'dark'

const App = () => {
  const timer = useTimer()
  const {
    mode,
    status,
    remainingTime,
    sessions,
    durations,
    start,
    pause,
    reset,
    updateDurations,
  } = timer
  const [theme, setTheme] = useLocalStorage<Theme>('pomodoro:theme', 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || isEditableElement(event.target)) {
        return
      }

      event.preventDefault()
      if (status === 'running') {
        pause()
        return
      }

      start()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [pause, start, status])

  return (
    <main className="app-shell" aria-live="polite">
      <section className="timer-card">
        <header className="card-header">
          <h1>Pomodoro Timer</h1>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((prev: Theme) => (prev === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </header>

        <ModeIndicator mode={mode} status={status} />
        <TimerDisplay seconds={remainingTime} />
        <TimerControls
          status={status}
          onStart={start}
          onPause={pause}
          onReset={reset}
        />

        <SessionCounter count={sessions} />

        <SettingPanel
          durations={durations}
          isRunning={status === 'running'}
          onSave={updateDurations}
        />
      </section>
    </main>
  )
}

export default App
