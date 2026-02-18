import styles from "./venus.module.css"

interface PuzzleOptions {
	container: HTMLElement
	gridSize: number
}

const EMPTY_TILE = -1

export function initVenus({ container, gridSize }: PuzzleOptions) {
	const tileIndices: number[] = [
		...Array(gridSize * gridSize - 1).keys(),
		EMPTY_TILE,
	]

	container.innerHTML = html`<div class="${styles.puzzle}"></div>`
	const puzzleElement = container.firstElementChild as HTMLElement

	puzzleElement.style.setProperty("--grid-size", `${gridSize}`)
	puzzleElement.style.setProperty(
		"--tile-size",
		`calc((100% - ${0.5 * 2}rem) / ${gridSize})`,
	)

	const tileElements = tileIndices.map((index) => {
		const tileElement = document.createElement("div")
		const isEmpty = index === EMPTY_TILE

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

	const handleClick = (index: number) => {
		const clickedTileIndex = tileIndices.indexOf(index)
		const emptyTileIndex = tileIndices.indexOf(EMPTY_TILE)

		if (areAdjacent(clickedTileIndex, emptyTileIndex, gridSize)) {
			// Swap the clicked tile with the empty tile
			;[tileIndices[clickedTileIndex], tileIndices[emptyTileIndex]] = [
				tileIndices[emptyTileIndex],
				tileIndices[clickedTileIndex],
			]
			updateTilePositions()
		}

		if (isSolved()) {
			puzzleElement.setAttribute("inert", "true")
			setTimeout(() => {
				alert("Venus pussel löst")
			}, 100)
		}
	}

	const isSolved = () =>
		tileIndices.every((value, index) => value === index || value === EMPTY_TILE)

	const updateTilePositions = () => {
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
	}

	shufflePuzzle(tileIndices, gridSize)
	updateTilePositions()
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

function html(strings: TemplateStringsArray, ...values: unknown[]) {
	return strings.reduce(
		(result, string, i) => result + string + (values[i] ?? ""),
		"",
	)
}
