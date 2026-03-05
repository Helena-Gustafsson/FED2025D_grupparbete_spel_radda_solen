import { Timer, TimerDisplay } from "./shared/timer"

export const globalTimer = new Timer()

const globalTimerElement = document.getElementById("game-timer") as HTMLElement

export const globalTimerDisplay = new TimerDisplay(
	globalTimer,
	globalTimerElement,
)
