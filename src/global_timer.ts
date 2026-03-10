import { Timer, TimerDisplay } from "./shared/timer"

export const globalTimer = new Timer()

export const globalTimerElement = document.querySelector(
	"#game-timer",
) as HTMLElement

export const globalTimerDisplay = new TimerDisplay(
	globalTimer,
	globalTimerElement,
)
