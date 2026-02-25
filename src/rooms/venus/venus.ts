import styles from "./venus.module.css"

interface PuzzleState {
	tileIndices: number[]
}

const STORAGE_KEY = "venus-puzzle-state"
const GRID_SIZE = 4
const EMPTY_TILE = -1
const TOTAL_TILES = GRID_SIZE * GRID_SIZE

let tileIndices: number[] = []
let tileElements: HTMLElement[] = []
let emptyTileIndex: number = -1

const container = document.getElementById("venus")

function html(strings: TemplateStringsArray, ...values: unknown[]): string {
	return strings.reduce((acc, str, i) => acc + str + (values[i] ?? ""), "")
}

export function initVenusRoom() {
	if (!container) return

	const savedState = loadState()
	if (savedState && !isSolvedState(savedState.tileIndices)) {
		tileIndices = savedState.tileIndices
	} else {
		tileIndices = [...Array(TOTAL_TILES - 1).keys(), EMPTY_TILE]
		shufflePuzzle()
	}

	emptyTileIndex = tileIndices.indexOf(EMPTY_TILE)
	initDom()
	renderAllPositions()
}

function initDom() {
	if (!container) return

	container.innerHTML = html`
		<div class="${styles.container}">
			<div><span class="${styles.timer}"></span></div>
			<div class="${styles.viewport}">
				<div class="${styles.puzzle}" tabindex="0"></div>
			</div>
		</div>
	`

	const puzzleElement = container.querySelector(
		`.${styles.puzzle}`,
	) as HTMLElement
	puzzleElement.style.setProperty("--grid-size", `${GRID_SIZE}`)
	puzzleElement.style.setProperty("--tile-size", `${100 / GRID_SIZE}%`)
	puzzleElement.addEventListener("keydown", handleKeyDown)

	tileElements = []
	for (let value = 0; value < TOTAL_TILES; value++) {
		const isEmpty = value === TOTAL_TILES - 1
		const el = document.createElement("button")

		el.className = isEmpty ? `${styles.tile} ${styles.empty}` : styles.tile
		el.setAttribute("tabindex", "-1")

		if (!isEmpty) {
			const row = Math.floor(value / GRID_SIZE)
			const col = value % GRID_SIZE

			el.style.setProperty("--tile-x", `${(col / (GRID_SIZE - 1)) * 100}%`)
			el.style.setProperty("--tile-y", `${(row / (GRID_SIZE - 1)) * 100}%`)
			el.addEventListener("click", () => handleTileClick(value))
		}

		puzzleElement.appendChild(el)
		tileElements[value] = el
	}
}

function handleTileClick(tileValue: number) {
	const clickedIdx = tileIndices.indexOf(tileValue)
	if (areAdjacent(clickedIdx, emptyTileIndex)) {
		performMove(clickedIdx)
	}
}

function handleKeyDown(ev: KeyboardEvent) {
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

	if (target !== -1) {
		ev.preventDefault()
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

	saveState({ tileIndices })

	if (isSolvedState(tileIndices)) {
		container?.setAttribute("inert", "")
		setTimeout(() => alert("Venus pussel löst"), 300)
	}
}

function updateElementPosition(index: number) {
	const val = tileIndices[index]
	const el =
		val === EMPTY_TILE ? tileElements[TOTAL_TILES - 1] : tileElements[val]
	if (!el) return

	el.style.setProperty("--offset-x", `${(index % GRID_SIZE) * 100}%`)
	el.style.setProperty("--offset-y", `${Math.floor(index / GRID_SIZE) * 100}%`)
}

function renderAllPositions() {
	tileIndices.forEach((_, i) => updateElementPosition(i))
}

function areAdjacent(indexA: number, indexB: number) {
	const rowA = Math.floor(indexA / GRID_SIZE),
		columnA = indexA % GRID_SIZE
	const rowB = Math.floor(indexB / GRID_SIZE),
		columnB = indexB % GRID_SIZE
	return Math.abs(rowA - rowB) + Math.abs(columnA - columnB) === 1
}

function shufflePuzzle() {
	let lastIdx = -1
	for (let i = 0; i < TOTAL_TILES * 40; i++) {
		const hole = tileIndices.indexOf(EMPTY_TILE)
		const moves = tileIndices
			.map((_, idx) => idx)
			.filter((idx) => areAdjacent(idx, hole) && idx !== lastIdx)
		const move = moves[Math.floor(Math.random() * moves.length)]
		lastIdx = hole
		;[tileIndices[hole], tileIndices[move]] = [
			tileIndices[move],
			tileIndices[hole],
		]
	}
}

function isSolvedState(indices: number[]) {
	return indices.every((v, i) => v === (i === TOTAL_TILES - 1 ? EMPTY_TILE : i))
}

function saveState(state: PuzzleState) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
function loadState(): PuzzleState | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return null
		const state = JSON.parse(raw)
		return isSolvedState(state.tileIndices) ? null : state
	} catch {
		return null
	}
}
