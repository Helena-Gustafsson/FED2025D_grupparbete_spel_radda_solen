import styles from "./venus.module.css"

// interface PuzzleOptions {
// 	container: HTMLElement
// 	gridSize: number
// }

const EMPTY_TILE = -1

export function initVenus() {
	const container = document.querySelector("#venus") as HTMLElement
	const gridSize = 4

	const tileIndices: number[] = [
		...Array(gridSize * gridSize - 1).keys(),
		EMPTY_TILE,
	]

	container.innerHTML = html`
		<div class="${styles.container}">
			<div>
				<span class="${styles.timer}"></span>
			</div>
			<div class="${styles.puzzle}"></div>
		</div>
	`

	const puzzleElement = container.querySelector(
		`.${styles.puzzle}`,
	) as HTMLElement

	puzzleElement.style.setProperty("--grid-size", `${gridSize}`)
	puzzleElement.style.setProperty(
		"--tile-size",
		`calc((100% - 1rem) / ${gridSize})`,
	)

	puzzleElement.setAttribute("tabindex", "0")

	puzzleElement.addEventListener("keydown", handleKeyDown)

	const tileElements = tileIndices.map((index) => {
		const tileElement = document.createElement("button")
		const isEmpty = index === EMPTY_TILE

		tileElement.setAttribute("tabindex", "-1")

		tileElement.className =
			isEmpty ? `${styles.tile} ${styles.empty}` : styles.tile

		if (!isEmpty) {
			const row = Math.floor(index / gridSize)
			const col = index % gridSize

			tileElement.style.setProperty(
				"--tile-x",
				`${(col / (gridSize - 1)) * 100}%`,
			)
			tileElement.style.setProperty(
				"--tile-y",
				`${(row / (gridSize - 1)) * 100}%`,
			)

			tileElement.addEventListener("click", () => handleClick(index))
		}

		puzzleElement.appendChild(tileElement)
		return tileElement
	})

	function handleClick(index: number) {
		const clickedTileIndex = tileIndices.indexOf(index)
		const emptyTileIndex = tileIndices.indexOf(EMPTY_TILE)

		if (areAdjacent(clickedTileIndex, emptyTileIndex, gridSize)) {
			;[tileIndices[clickedTileIndex], tileIndices[emptyTileIndex]] = [
				tileIndices[emptyTileIndex],
				tileIndices[clickedTileIndex],
			]
			updateTilePositions(tileIndices, tileElements, container, gridSize)
		}
	}

	function handleKeyDown(event: KeyboardEvent) {
		const emptyTileIndex = tileIndices.indexOf(EMPTY_TILE)
		const row = Math.floor(emptyTileIndex / gridSize)
		const col = emptyTileIndex % gridSize
		let targetPosition = -1

		if (event.key === "ArrowUp" && row < gridSize - 1) {
			targetPosition = emptyTileIndex + gridSize
		} else if (event.key === "ArrowDown" && row > 0) {
			targetPosition = emptyTileIndex - gridSize
		} else if (event.key === "ArrowLeft" && col < gridSize - 1) {
			targetPosition = emptyTileIndex + 1
		} else if (event.key === "ArrowRight" && col > 0) {
			targetPosition = emptyTileIndex - 1
		}

		if (targetPosition !== -1) {
			event.preventDefault()
			;[tileIndices[emptyTileIndex], tileIndices[targetPosition]] = [
				tileIndices[targetPosition],
				tileIndices[emptyTileIndex],
			]
			updateTilePositions(tileIndices, tileElements, container, gridSize)
		}
	}

	shufflePuzzle(tileIndices, gridSize)
	updateTilePositions(tileIndices, tileElements, container, gridSize)
}

function areAdjacent(tileA: number, tileB: number, gridSize: number) {
	const rowA = Math.floor(tileA / gridSize)
	const colA = tileA % gridSize
	const rowB = Math.floor(tileB / gridSize)
	const colB = tileB % gridSize

	return Math.abs(rowA - rowB) + Math.abs(colA - colB) === 1
}

function shufflePuzzle(tileIndices: number[], gridSize: number) {
	let previousIndex = -1
	const iterations = gridSize * gridSize * 20

	for (let i = 0; i < iterations; i++) {
		const emptyTileIndex = tileIndices.indexOf(EMPTY_TILE)
		const options = tileIndices
			.map((_, index) => index)
			.filter(
				(index) =>
					areAdjacent(index, emptyTileIndex, gridSize) &&
					index !== previousIndex,
			)

		const randomIndex = options[Math.floor(Math.random() * options.length)]

		previousIndex = emptyTileIndex
		;[tileIndices[emptyTileIndex], tileIndices[randomIndex]] = [
			tileIndices[randomIndex],
			tileIndices[emptyTileIndex],
		]
	}
}

function updateTilePositions(
	tileIndices: number[],
	tileElements: HTMLElement[],
	container: HTMLElement,
	gridSize: number,
) {
	tileIndices.forEach((index, i) => {
		const tileElement =
			index === EMPTY_TILE ?
				tileElements[tileElements.length - 1]
			:	tileElements[index]

		const row = Math.floor(i / gridSize)
		const col = i % gridSize

		tileElement.style.setProperty("--offset-x", `${col * 100}%`)
		tileElement.style.setProperty("--offset-y", `${row * 100}%`)
	})

	document.dispatchEvent(
		new CustomEvent("venus-tile-moved", {
			bubbles: true,
			detail: { tileIndices },
		}),
	)

	if (isSolved(tileIndices)) {
		container.setAttribute("inert", "")

		setTimeout(() => {
			alert("Venus pussel löst")
		}, 300)
	}
}

function isSolved(tileIndices: number[]) {
	return tileIndices.every(
		(value, index) => value === index || value === EMPTY_TILE,
	)
}

function html(strings: TemplateStringsArray, ...values: unknown[]) {
	return strings.reduce(
		(result, string, i) => result + string + (values[i] ?? ""),
		"",
	)
}
