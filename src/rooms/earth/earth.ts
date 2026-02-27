import "./earth.css"
import { Timer, TimerDisplay } from "../../shared/timer"

const SIZE = 5
const STORAGE_KEY = "earth-puzzle-state"

export function initEarthRoom(): void {
	const container = document.getElementById("earth-room")
	if (!container) return

	// Hämta element med specifika klasser
	const board = container.querySelector(".earth-board") as HTMLElement
	const startLayer = container.querySelector(
		".earth-start-layer",
	) as HTMLElement
	const winLayer = container.querySelector(".earth-win-layer") as HTMLElement
	const timeDisplayElement = container.querySelector(
		".earth-timer-display",
	) as HTMLElement
	const finalTimeSpan = container.querySelector(
		".earth-final-time",
	) as HTMLElement

	// Initiera Timer-modulerna
	const timer = new Timer()
	const display = new TimerDisplay(timer, timeDisplayElement)

	// --- HJÄLPFUNKTIONER ---

	function saveState(): void {
		const cells = board.querySelectorAll(".earth-cell")
		const gridState = Array.from(cells).map(
			(cell) => cell.getAttribute("data-on") === "true",
		)

		localStorage.setItem(
			STORAGE_KEY,
			JSON.stringify({ gridState, elapsedTime: timer.getTime() }),
		)
	}

	function toggleCell(row: number, col: number): void {
		const cell = board.querySelector<HTMLButtonElement>(
			`.earth-cell[data-row="${row}"][data-col="${col}"]`,
		)
		if (cell) {
			const isOn = cell.getAttribute("data-on") === "true"
			cell.setAttribute("data-on", (!isOn).toString())
		}
	}

	function applyPattern(row: number, col: number): void {
		const coords = [
			{ r: row, c: col },
			{ r: row - 1, c: col },
			{ r: row + 1, c: col },
			{ r: row, c: col - 1 },
			{ r: row, c: col + 1 },
		]
		coords.forEach((pos) => toggleCell(pos.r, pos.c))
	}

	function checkWin(): void {
		const active = board.querySelectorAll('.earth-cell[data-on="true"]')
		if (active.length === 0 && timer.getTime() > 0) {
			timer.stop()
			display.stop()

			const totalMs = timer.getTime()
			const sec = (totalMs / 1000).toFixed(1)
			finalTimeSpan.textContent = sec

			winLayer.classList.remove("hidden")
			localStorage.removeItem(STORAGE_KEY)
		}
	}

	// --- INITIERING ---

	// Skapa brädet
	for (let r = 0; r < SIZE; r++) {
		for (let c = 0; c < SIZE; c++) {
			const btn = document.createElement("button")
			btn.className = "earth-cell"
			btn.dataset.row = r.toString()
			btn.dataset.col = c.toString()
			board.appendChild(btn)
		}
	}

	// Ladda sparat läge
	const saved = localStorage.getItem(STORAGE_KEY)
	if (saved) {
		const { gridState, elapsedTime } = JSON.parse(saved)
		const cells = board.querySelectorAll(".earth-cell")
		gridState.forEach((on: boolean, i: number) =>
			cells[i].setAttribute("data-on", on.toString()),
		)

		timer.load(elapsedTime)
		timer.start()
		display.start()
		startLayer.classList.add("hidden")
	}

	// --- EVENTS ---

	container
		.querySelector(".earth-start-trigger")
		?.addEventListener("click", () => {
			startLayer.classList.add("hidden")

			// Shuffle (slumpa fram ett pussel)
			for (let i = 0; i < 15; i++) {
				applyPattern(
					Math.floor(Math.random() * SIZE),
					Math.floor(Math.random() * SIZE),
				)
			}

			// Säkra att det inte är tomt
			if (board.querySelectorAll('.earth-cell[data-on="true"]').length === 0)
				applyPattern(0, 0)

			timer.reset()
			timer.start()
			display.start()
			saveState()
		})

	board.addEventListener("click", (e) => {
		const target = e.target as HTMLElement
		if (
			!target.classList.contains("earth-cell") ||
			winLayer.classList.contains("hidden") === false
		)
			return

		applyPattern(parseInt(target.dataset.row!), parseInt(target.dataset.col!))
		saveState()
		checkWin()
	})
}
