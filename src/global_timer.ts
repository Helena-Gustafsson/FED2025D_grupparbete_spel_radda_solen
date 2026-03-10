import { Timer, TimerDisplay } from "./shared/timer"

export const globalTimer = new Timer()

export const globalTimerElement = document.querySelector(
	".timer-display",
) as HTMLElement

export const globalTimerDisplay = new TimerDisplay(
	globalTimer,
	globalTimerElement,
)
