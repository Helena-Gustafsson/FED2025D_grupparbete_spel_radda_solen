import "./earth.css"
import { Timer, TimerDisplay } from "../../shared/timer"

interface EarthState {
	gridState: boolean[]
	elapsedTime: number
}

const STORAGE_KEY = "earth-puzzle-state"
const GRID_SIZE = 5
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

	if (saved) {
		resumeGame()
	}
}

function initDom() {
	if (!container) return

	container.style.setProperty("--grid-size", GRID_SIZE.toString())

	const boardEl = container.querySelector(".earth-board") as HTMLElement
	const timerEl = container.querySelector(".earth-timer-display") as HTMLElement
	timerDisplay = new TimerDisplay(timer, timerEl)

	gridState.forEach((_, i) => {
		const btn = document.createElement("button")
		btn.className = "earth-cell"
		btn.addEventListener("click", () => handleCellClick(i))
		boardEl.appendChild(btn)
	})

	console.log(container)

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
	console.log("Starting new game")

	container?.querySelector(".earth-start-layer")?.classList.add("hidden")
	shufflePuzzle()
	timer.reset()
	timer.start()
	timerDisplay.start()
	saveState()
}

function resumeGame() {
	container?.querySelector(".earth-start-layer")?.classList.add("hidden")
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
		handleWin()
	}
}

function applyPattern(index: number) {
	const row = Math.floor(index / GRID_SIZE)
	const col = index % GRID_SIZE

	const coords = [
		{ r: row, c: col },
		{ r: row - 1, c: col },
		{ r: row + 1, c: col },
		{ r: row, c: col - 1 },
		{ r: row, c: col + 1 },
	]

	coords.forEach(({ r, c }) => {
		if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) {
			const i = r * GRID_SIZE + c
			gridState[i] = !gridState[i]
		}
	})
}

function updateBoardDom() {
	const cells = container?.querySelectorAll(".earth-cell")
	cells?.forEach((cell, i) => {
		cell.setAttribute("data-on", gridState[i].toString())
	})
}

function handleWin() {
	timer.stop()
	timerDisplay.stop()

	const winLayer = container?.querySelector(".earth-win-layer")
	const finalTime = container?.querySelector(".earth-final-time")

	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)
	winLayer?.classList.remove("hidden")

	localStorage.removeItem(STORAGE_KEY)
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
