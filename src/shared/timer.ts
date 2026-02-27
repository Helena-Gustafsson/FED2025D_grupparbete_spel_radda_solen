export class Timer {
	#startTime: number = 0
	#elapsedTime: number = 0

	/**
	 * Returnerar total tid i millisekunder.
	 */
	getTime(): number {
		if (this.#startTime === 0) return this.#elapsedTime
		return this.#elapsedTime + (Date.now() - this.#startTime)
	}

	/**
	 * Startar eller återupptar tidtagningen.
	 */
	start(): void {
		if (this.#startTime === 0) {
			this.#startTime = Date.now()
		}
	}

	/**
	 * Pausar tidtagningen och sparar den ackumulerade tiden.
	 */
	stop(): void {
		if (this.#startTime !== 0) {
			this.#elapsedTime += Date.now() - this.#startTime
			this.#startTime = 0
		}
	}

	/**
	 * Nollställer timern helt.
	 */
	reset(): void {
		this.#startTime = 0
		this.#elapsedTime = 0
	}

	/**
	 * Används för att injicera sparad tid (t.ex. från localStorage).
	 */
	load(ms: number): void {
		this.#elapsedTime = ms
		this.#startTime = 0
	}
}

export class TimerDisplay {
	#timer: Timer
	#displayElement: HTMLElement
	#intervalId: number | null = null
	#lastSeconds: number = -1

	constructor(timer: Timer, displayElement: HTMLElement) {
		this.#timer = timer
		this.#displayElement = displayElement
	}

	/**
	 * Startar den visuella uppdateringen (5 gånger per sekund).
	 */
	start(): void {
		if (this.#intervalId !== null) return

		this.updateDisplay()
		this.#intervalId = setInterval(() => this.updateDisplay(), 200)
	}

	/**
	 * Stoppar den visuella uppdateringen.
	 */
	stop(): void {
		if (this.#intervalId !== null) {
			clearInterval(this.#intervalId)
			this.#intervalId = null
		}
	}

	/**
	 * Formaterar och skriver ut tiden till DOM:en.
	 * Uppdaterar bara textContent om sekunden faktiskt har ändrats.
	 */
	updateDisplay(): void {
		const time = this.#timer.getTime()
		const totalSeconds = Math.floor(time / 1000)

		// Optimering: rör bara DOM om sekunden slagit om
		if (totalSeconds !== this.#lastSeconds) {
			const minutes = Math.floor(totalSeconds / 60)
			const seconds = totalSeconds % 60

			this.#displayElement.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`
			this.#lastSeconds = totalSeconds
		}
	}
}
