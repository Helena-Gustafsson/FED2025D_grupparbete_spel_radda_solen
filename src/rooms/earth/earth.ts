import "./earth.css"
import { Timer, TimerDisplay } from "../../shared/timer"

import { globalTimer, globalTimerDisplay } from "../../global_timer"
// import { calculateScore } from "../../shared/score"
// import { saveScore, setCurrentRoom, setElapsedTime } from "../../shared/storage"
import { handleWin } from "../../shared/handle_win"

interface EarthState {
	gridState: boolean[]
	elapsedTime: number
}

const STORAGE_KEY = "earth-puzzle-state"
const GRID_SIZE = 4
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE

let gridState: boolean[] = []
let timer: Timer
let timerDisplay: TimerDisplay
const container = document.getElementById("earth-room")

export function initEarthRoom() {
	if (!container) return

	timer = new Timer()

	const saved = loadState()

	if (saved) {
		gridState = saved.gridState
		timer.load(saved.elapsedTime)
	} else {
		gridState = Array(TOTAL_CELLS).fill(false)
	}

	initDom()

	if (saved) resumeGame()
}

function initDom() {
	if (!container) return

	const boardElement = container.querySelector(".earth-board") as HTMLElement
	boardElement.style.setProperty("--grid-size", GRID_SIZE.toString())

	const timerElement = container.querySelector(
		".earth-timer-display",
	) as HTMLElement
	timerDisplay = new TimerDisplay(timer, timerElement)

	gridState.forEach((_, i) => {
		const button = document.createElement("button")
		button.className = "earth-cell"
		button.addEventListener("click", () => handleCellClick(i))
		boardElement.appendChild(button)
	})

	// Lägg till event listeners
	container
		.querySelector(".earth-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".earth-next-planet")
		?.addEventListener("click", markEarthRoomCompleted)

	updateBoardDom()
}

function startNewGame() {
	container?.querySelector(".earth-start-layer")?.classList.add("hidden")
	container
		?.querySelectorAll(".invisible")
		.forEach((el) => el.classList.remove("invisible"))

	shufflePuzzle()

	timer.reset()
	timer.start()
	timerDisplay.start()

	globalTimer.start()
	globalTimerDisplay.start()

	saveState()
}

function resumeGame() {
	container?.querySelector(".earth-start-layer")?.classList.add("hidden")
	container
		?.querySelectorAll(".invisible")
		.forEach((el) => el.classList.remove("invisible"))
	timer.start()
	timerDisplay.start()
	updateBoardDom()
}

function handleCellClick(index: number) {
	if (timer.getTime() === 0) return

	applyPattern(index)
	updateBoardDom()
	saveState()

	if (isSolved()) {
		handleWin("earth", container, timer, timerDisplay)
	}
}

function applyPattern(index: number) {
	const cellRow = Math.floor(index / GRID_SIZE)
	const cellCol = index % GRID_SIZE

	const coords = [
		{ row: cellRow, col: cellCol },
		{ row: cellRow - 1, col: cellCol },
		{ row: cellRow + 1, col: cellCol },
		{ row: cellRow, col: cellCol - 1 },
		{ row: cellRow, col: cellCol + 1 },
	]

	coords.forEach(({ row, col }) => {
		if (row >= 0 && row < GRID_SIZE && col >= 0 && col < GRID_SIZE) {
			const positionIndex = row * GRID_SIZE + col

			gridState[positionIndex] = !gridState[positionIndex]
		}
	})
}

function updateBoardDom() {
	const cells = container?.querySelectorAll(".earth-cell")

	cells?.forEach((cell, i) => {
		cell.setAttribute("data-on", gridState[i].toString())
	})
}

function shufflePuzzle() {
	for (let i = 0; i < 15; i++) {
		applyPattern(Math.floor(Math.random() * TOTAL_CELLS))
	}
	if (isSolved()) shufflePuzzle()
	updateBoardDom()
}

function isSolved() {
	return gridState.every((on) => !on)
}

// function handleWin() {
// 	timer.stop()
// 	timerDisplay.stop()

// 	globalTimer.stop()
// 	globalTimerDisplay.stop()

// 	const winLayer = container?.querySelector(".earth-win-layer")
// 	const finalTime = container?.querySelector(".earth-final-time")
// 	const finalScore = container?.querySelector(".earth-final-score")

// 	const score = calculateScore(timer.getTime())

// 	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)
// 	if (finalScore) finalScore.textContent = score.toString()

// 	saveScore(score)

// 	setElapsedTime(globalTimer.getTime())

// 	setCurrentRoom("venus")

// 	winLayer?.classList.remove("hidden")

// 	localStorage.removeItem(STORAGE_KEY)
// }

function saveState() {
	localStorage.setItem(
		STORAGE_KEY,
		JSON.stringify({ gridState, elapsedTime: timer.getTime() }),
	)
}

function loadState(): EarthState | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return null
		const state = JSON.parse(raw)
		// Om spelet redan är löst i sparat tillstånd, starta om från början
		return state.gridState.every((on: boolean) => !on) ? null : state
	} catch {
		return null
	}
}

function markEarthRoomCompleted() {
	dispatchEvent(new Event("EARTH_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
