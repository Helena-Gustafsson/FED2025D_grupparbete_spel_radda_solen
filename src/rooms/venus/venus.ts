import "./venus.css"
import { Timer, TimerDisplay } from "../../shared/timer"
import { globalTimer, globalTimerDisplay } from "../../global_timer"
import { handleWin } from "../../shared/handle_win"

const GRID_SIZE = 4
const EMPTY_TILE_VALUE = -1
const TOTAL_TILES = GRID_SIZE * GRID_SIZE

let tileIndices: number[] = []
let tileElements: HTMLElement[] = []
let emptyTileIndex: number = -1
let timer: Timer
let timerDisplay: TimerDisplay
const container = document.getElementById("venus-room")
let completed = false

export function initVenusRoom() {
	if (!container) return

	timer = new Timer()

	tileIndices = [...Array(TOTAL_TILES - 1).keys(), EMPTY_TILE_VALUE]

	emptyTileIndex = tileIndices.indexOf(EMPTY_TILE_VALUE)

	initDom()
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

	for (let tileIndex = 0; tileIndex < TOTAL_TILES; tileIndex++) {
		const isEmpty = tileIndex === TOTAL_TILES - 1
		const tileElement = document.createElement("button")

		tileElement.className =
			isEmpty ? "venus-tile venus-tile-empty" : "venus-tile"
		tileElement.setAttribute("tabindex", "-1") // Hantera fokus manuellt

		if (!isEmpty) {
			const row = Math.floor(tileIndex / GRID_SIZE)
			const col = tileIndex % GRID_SIZE

			// Låser bild-delen till brickan (0-100% baserat på originalposition)
			tileElement.style.setProperty(
				"--tile-x",
				`${(col / (GRID_SIZE - 1)) * 100}%`,
			)
			tileElement.style.setProperty(
				"--tile-y",
				`${(row / (GRID_SIZE - 1)) * 100}%`,
			)

			tileElement.addEventListener("click", () => handleTileClick(tileIndex))
		}

		puzzleElement.appendChild(tileElement)
		tileElements[tileIndex] = tileElement
	}

	container
		.querySelector(".venus-start-trigger")
		?.addEventListener("click", startNewGame)
	container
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
	document.querySelector(".global-timer")?.classList.remove("invisible")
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

	// Bestämmer vilken bricka som ska flyttas baserat på piltangenterna och den tomma brickans position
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
	if (completed) return

	const prevEmptyIdx = emptyTileIndex

	// Byt plats på den klickade brickan och den tomma platsen [A, B] = [B, A]
	;[tileIndices[emptyTileIndex], tileIndices[targetIdx]] = [
		tileIndices[targetIdx],
		tileIndices[emptyTileIndex],
	]
	// Uppdatera indexet för den tomma brickan
	emptyTileIndex = targetIdx

	updateElementPosition(prevEmptyIdx)
	updateElementPosition(emptyTileIndex)

	if (isSolved()) {
		completed = true

		setTimeout(() => {
			handleWin("venus", container, timer, timerDisplay)
		}, 400)
	}
}

function renderAllPositions() {
	tileIndices.forEach((_, i) => updateElementPosition(i))
}

function updateElementPosition(tileIndex: number) {
	// Hämta värdet på brickan som ska visas på den aktuella positionen
	const tileValue = tileIndices[tileIndex]
	// Om det är den tomma brickan, använd den sista elementet i tileElements (som är reserverat för den tomma brickan), annars använd det element som motsvarar tileValue
	const tileElement =
		tileValue === EMPTY_TILE_VALUE ?
			tileElements[TOTAL_TILES - 1]
		:	tileElements[tileValue]

	if (tileElement) {
		tileElement.style.setProperty(
			"--offset-x",
			`${(tileIndex % GRID_SIZE) * 100}%`,
		)
		tileElement.style.setProperty(
			"--offset-y",
			`${Math.floor(tileIndex / GRID_SIZE) * 100}%`,
		)
	}
}

function areAdjacent(a: number, b: number) {
	const rowA = Math.floor(a / GRID_SIZE)
	const colA = a % GRID_SIZE

	const rowB = Math.floor(b / GRID_SIZE)
	const colB = b % GRID_SIZE

	// Två brickor är intill varandra om de är i samma rad och kolumnerna skiljer sig med 1, eller i samma kolumn och raderna skiljer sig med 1
	return Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1
}

function shufflePuzzle() {
	let lastMoveIndex = -1

	for (let i = 0; i < GRID_SIZE * 200; i++) {
		const moves = tileIndices
			.map((_, tileIndex) => tileIndex)
			.filter(
				(tileIndex) =>
					areAdjacent(tileIndex, emptyTileIndex) && tileIndex !== lastMoveIndex,
			)

		const move = moves[Math.floor(Math.random() * moves.length)]

		lastMoveIndex = emptyTileIndex
		// Byt plats på den valda brickan och den tomma platsen [A, B] = [B, A]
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
			tileValue ===
			(tileIndex === TOTAL_TILES - 1 ? EMPTY_TILE_VALUE : tileIndex),
	)
}

function markVenusRoomCompleted() {
	dispatchEvent(new Event("VENUS_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
