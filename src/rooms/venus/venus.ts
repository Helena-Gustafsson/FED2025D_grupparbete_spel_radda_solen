import "./venus.css"
import { Timer, TimerDisplay } from "../../shared/timer"

import { globalTimer, globalTimerDisplay } from "../../global_timer"
// import { calculateScore } from "../../shared/score"
// import { saveScore, setCurrentRoom, setElapsedTime } from "../../shared/storage"
import { handleWin } from "../../shared/handle_win"

interface VenusState {
	tileIndices: number[]
	elapsedTime: number
}

const STORAGE_KEY = "venus-puzzle-state"
const GRID_SIZE = 4
const EMPTY_TILE = -1
const TOTAL_TILES = GRID_SIZE * GRID_SIZE

let tileIndices: number[] = []
let tileElements: HTMLElement[] = []
let emptyTileIndex: number = -1
let timer: Timer
let timerDisplay: TimerDisplay
const container = document.getElementById("venus-room")

export function initVenusRoom() {
	if (!container) return

	timer = new Timer()

	const saved = loadState()

	if (saved) {
		tileIndices = saved.tileIndices
		timer.load(saved.elapsedTime)
	} else {
		// Startläge: 0, 1, 2... 14, -1
		tileIndices = [...Array(TOTAL_TILES - 1).keys(), EMPTY_TILE]
	}

	emptyTileIndex = tileIndices.indexOf(EMPTY_TILE)

	initDom()

	if (saved) resumeGame()
}

function initDom() {
	if (!container) return

	const puzzleElement = container!.querySelector(".venus-puzzle") as HTMLElement
	const timerElement = container!.querySelector(
		".venus-timer-display",
	) as HTMLElement
	timerDisplay = new TimerDisplay(timer, timerElement)

	// Sätt CSS-variabler för gränssnittet
	puzzleElement.style.setProperty("--grid-size", `${GRID_SIZE}`)
	puzzleElement.style.setProperty("--tile-size", `${100 / GRID_SIZE}%`)

	tileElements = []

	for (let value = 0; value < TOTAL_TILES; value++) {
		const isEmpty = value === TOTAL_TILES - 1
		const el = document.createElement("button")
		el.className = isEmpty ? "venus-tile venus-tile-empty" : "venus-tile"
		el.setAttribute("tabindex", "-1") // Hantera fokus manuellt

		if (!isEmpty) {
			const row = Math.floor(value / GRID_SIZE)
			const col = value % GRID_SIZE

			// Låser bild-delen till brickan (0-100% baserat på originalposition)
			el.style.setProperty("--tile-x", `${(col / (GRID_SIZE - 1)) * 100}%`)
			el.style.setProperty("--tile-y", `${(row / (GRID_SIZE - 1)) * 100}%`)

			el.addEventListener("click", () => handleTileClick(value))
		}

		puzzleElement.appendChild(el)
		tileElements[value] = el
	}

	container!
		.querySelector(".venus-start-trigger")
		?.addEventListener("click", startNewGame)
	container!
		.querySelector(".venus-next-planet")
		?.addEventListener("click", markVenusRoomCompleted)
	puzzleElement.addEventListener("keydown", handleKeyDown)

	renderAllPositions()
}

function startNewGame() {
	container?.querySelector(".venus-start-layer")?.classList.add("hidden")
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
	container?.querySelector(".venus-start-layer")?.classList.add("hidden")
	timer.start()
	timerDisplay.start()
	renderAllPositions()
}

function handleTileClick(tileValue: number) {
	if (timer.getTime() === 0) return

	const clickedIndex = tileIndices.indexOf(tileValue)

	if (areAdjacent(clickedIndex, emptyTileIndex)) {
		performMove(clickedIndex)
	}
}

function handleKeyDown(ev: KeyboardEvent) {
	if (timer.getTime() === 0) return
	const row = Math.floor(emptyTileIndex / GRID_SIZE)
	const col = emptyTileIndex % GRID_SIZE
	let target = -1

	if (ev.key === "ArrowUp" && row < GRID_SIZE - 1)
		target = emptyTileIndex + GRID_SIZE
	else if (ev.key === "ArrowDown" && row > 0)
		target = emptyTileIndex - GRID_SIZE
	else if (ev.key === "ArrowLeft" && col < GRID_SIZE - 1)
		target = emptyTileIndex + 1
	else if (ev.key === "ArrowRight" && col > 0) target = emptyTileIndex - 1

	ev.preventDefault()
	if (target !== -1) {
		performMove(target)
	}
}

function performMove(targetIdx: number) {
	const prevEmptyIdx = emptyTileIndex
	;[tileIndices[emptyTileIndex], tileIndices[targetIdx]] = [
		tileIndices[targetIdx],
		tileIndices[emptyTileIndex],
	]
	emptyTileIndex = targetIdx

	updateElementPosition(prevEmptyIdx)
	updateElementPosition(emptyTileIndex)
	saveState()

	if (isSolved()) handleWin("venus", container, timer, timerDisplay)
}

function renderAllPositions() {
	tileIndices.forEach((_, i) => updateElementPosition(i))
}

function updateElementPosition(index: number) {
	const val = tileIndices[index]
	const el =
		val === EMPTY_TILE ? tileElements[TOTAL_TILES - 1] : tileElements[val]
	if (el) {
		el.style.setProperty("--offset-x", `${(index % GRID_SIZE) * 100}%`)
		el.style.setProperty(
			"--offset-y",
			`${Math.floor(index / GRID_SIZE) * 100}%`,
		)
	}
}

function areAdjacent(a: number, b: number) {
	const rowA = Math.floor(a / GRID_SIZE)
	const colA = a % GRID_SIZE

	const rowB = Math.floor(b / GRID_SIZE)
	const colB = b % GRID_SIZE

	return Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1
}

function shufflePuzzle() {
	let lastIdx = -1

	for (let i = 0; i < GRID_SIZE * 100; i++) {
		const moves = tileIndices
			.map((_, idx) => idx)
			.filter((idx) => areAdjacent(idx, emptyTileIndex) && idx !== lastIdx)

		const move = moves[Math.floor(Math.random() * moves.length)]

		lastIdx = emptyTileIndex
		;[tileIndices[emptyTileIndex], tileIndices[move]] = [
			tileIndices[move],
			tileIndices[emptyTileIndex],
		]
		emptyTileIndex = move
	}

	renderAllPositions()
}

function isSolved() {
	return tileIndices.every(
		(tileValue, tileIndex) =>
			tileValue === (tileIndex === TOTAL_TILES - 1 ? EMPTY_TILE : tileIndex),
	)
}

// function handleWin() {
// 	timer.stop()
// 	timerDisplay.stop()

// 	globalTimer.stop()
// 	globalTimerDisplay.stop()

// 	const finalTime = container?.querySelector(".venus-final-time")
// 	const winLayer = container?.querySelector(".venus-win-layer")
// 	const finalScore = container?.querySelector(".venus-final-score")

// 	const score = calculateScore(timer.getTime())

// 	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)

// 	if (finalScore) finalScore.textContent = score.toString()

// 	saveScore(score)

// 	setElapsedTime(globalTimer.getTime())

// 	setCurrentRoom("mercury")

// 	winLayer?.classList.remove("hidden")

// 	localStorage.removeItem(STORAGE_KEY)
// }

function saveState() {
	localStorage.setItem(
		STORAGE_KEY,
		JSON.stringify({ tileIndices, elapsedTime: timer.getTime() }),
	)
}

function loadState(): VenusState | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return null
		const state = JSON.parse(raw)
		return isSolved() ? null : state
	} catch {
		return null
	}
}

function markVenusRoomCompleted() {
	dispatchEvent(new Event("VENUS_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
