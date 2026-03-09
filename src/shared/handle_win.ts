import { saveScore, setCurrentRoom, setElapsedTime } from "./storage"
import { calculateScore } from "./score"
import { globalTimer, globalTimerDisplay } from "../global_timer"
import type { Timer, TimerDisplay } from "./timer"

const planets = [
	"uranus",
	"saturn",
	"jupiter",
	"mars",
	"earth",
	"venus",
	"mercury",
]

export function handleWin(
	planet: string,
	container: HTMLElement | null,
	timer: Timer,
	timerDisplay: TimerDisplay,
) {
	timer.stop()
	timerDisplay.stop()

	globalTimer.stop()
	globalTimerDisplay.stop()

	const winLayer = container?.querySelector(`.${planet}-win-layer`)
	const finalTime = container?.querySelector(`.${planet}-final-time`)
	const finalPoints = container?.querySelector(`.${planet}-final-score`)

	const viewport = container?.querySelector(`.${planet}-viewport`)

	viewport?.classList.add("invisible")

	const timerDisplayElement = container?.querySelector(".timer-display")

	timerDisplayElement?.classList.add("invisible")

	const score = calculateScore(timer.getTime())

	const totalSeconds = Math.floor(timer.getTime() / 1000)

	const minutes = Math.floor(totalSeconds / 60)
	const seconds = totalSeconds % 60

	if (finalTime)
		finalTime.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`

	winLayer?.classList.remove("hidden")

	if (finalPoints) finalPoints.textContent = score.toString()

	saveScore(score)

	setElapsedTime(globalTimer.getTime())

	const nextPlanetIndex = planets.indexOf(planet) + 1

	setCurrentRoom(planets[nextPlanetIndex])
}
