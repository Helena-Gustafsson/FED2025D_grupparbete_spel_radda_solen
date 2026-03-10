import "./earth.css"
import { Timer, TimerDisplay } from "../../shared/timer"
import { globalTimer, globalTimerDisplay } from "../../global_timer"
import { handleWin } from "../../shared/handle_win"

const GRID_SIZE = 4
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE

let gridState: boolean[] = []
let timer: Timer
let timerDisplay: TimerDisplay
const container = document.getElementById("earth-room")

export function initEarthRoom() {
	if (!container) return

	timer = new Timer()

	gridState = Array(TOTAL_CELLS).fill(false)

	initDom()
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
	document.querySelector(".global-timer")?.classList.remove("invisible")
}

function handleCellClick(index: number) {
	if (timer.getTime() === 0) return

	applyPattern(index)
	updateBoardDom()

	if (isSolved()) handleWin("earth", container, timer, timerDisplay)
}

function applyPattern(cellIndex: number) {
	const cellRow = Math.floor(cellIndex / GRID_SIZE)
	const cellCol = cellIndex % GRID_SIZE

	// Definierar koordinaterna för den klickade cellen och dess fyra grannar
	const coordinates = [
		{ row: cellRow, col: cellCol },
		{ row: cellRow - 1, col: cellCol },
		{ row: cellRow + 1, col: cellCol },
		{ row: cellRow, col: cellCol - 1 },
		{ row: cellRow, col: cellCol + 1 },
	]

	coordinates.forEach(({ row, col }) => {
		// Kontrollera att koordinaterna är inom brädets gränser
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
	for (let i = 0; i < TOTAL_CELLS * 100; i++) {
		applyPattern(Math.floor(Math.random() * TOTAL_CELLS))
	}

	// Om det av någon anledning skulle råka bli löst, blanda en gång till
	if (isSolved()) {
		console.info("🤯")
		shufflePuzzle()
	}

	updateBoardDom()
}

function isSolved() {
	return gridState.every((on) => !on)
}

function markEarthRoomCompleted() {
	dispatchEvent(new Event("EARTH_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
