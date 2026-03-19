# Pomodoro Timer (React + TypeScript + Vite)

A clean, keyboard-friendly Pomodoro timer built with React 19, TypeScript, and Vite.

The app supports focus/break cycles, session tracking, local persistence, theme toggle, and a completion sound.

## Features

- Focus and break modes with automatic mode switching
- Start, pause, and reset controls
- Completed focus session counter
- Configurable focus/break durations (1-120 minutes)
- Persistent state in localStorage
  - Theme
  - Durations
  - Session count
- Keyboard shortcut: press Space to start/pause timer (ignored inside form fields)
- Light and dark theme support
- Audible notification on phase transition

## Tech Stack

- React 19
- TypeScript 5
- Vite 8
- ESLint 9
- Bun (recommended in this workspace)

## Quick Start

### Prerequisites

- Bun 1.1+ (recommended)
  - npm also works if preferred

### Install

```bash
bun install
```

### Run Dev Server

```bash
bun run dev
```

Open the URL shown by Vite (usually http://localhost:5173).

### Build for Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

### Lint

```bash
bun run lint
```

## Available Scripts

Defined in package.json:

- dev: start Vite dev server
- build: type-check (project references) and build with Vite
- lint: run ESLint across the repo
- preview: preview the built app locally

## Project Structure

```text
src/
  App.tsx                      # App composition and keyboard/theme wiring
  App.css                      # Timer UI styles
  index.css                    # Design tokens and global styles
  main.tsx                     # React entry point
  components/
    ModeIndicator.tsx          # Current mode + status pills
    SessionCounter.tsx         # Completed focus sessions display
    SettingPanel.tsx           # Duration settings form
    TimerControls.tsx          # Start/Pause/Reset actions
    TimerDisplay.tsx           # MM:SS timer output
  hooks/
    useLocalStorage.ts         # Generic persistent state hook
    useTimer.ts                # Timer state machine and interval logic
  types/
    timer.ts                   # Timer domain types
  utils/
    audio.ts                   # Notification beep
    dom.ts                     # Editable element guard for keyboard shortcut
    time.ts                    # Seconds -> MM:SS formatter
```

## Behavior Notes

- Timer updates every 250ms for smooth UI while remaining second-accurate.
- When a focus cycle ends:
  - Sessions increment by 1
  - Notification sound plays
  - Mode switches to break automatically
- Saving new durations while timer is not running resets to the current mode's new duration.
- Saving while running is blocked in the UI.

## Local Storage Keys

- pomodoro:theme
- pomodoro:durations
- pomodoro:sessions

## Known Improvements

- App.css still contains extra legacy template styles unrelated to the timer UI. Removing that unused CSS would make maintenance easier.
- Add unit tests for useTimer transitions and timing behavior.
- Add an .env.example if future runtime configuration is introduced.

## Troubleshooting

- If bun run devv fails, use bun run dev (the defined script is dev).
- If notification sound does not play, your browser may block audio until user interaction. Start the timer using a click/key interaction first.

## License

No license file is currently present in this repository.
