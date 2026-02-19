export class Timer {
	#startTime: number
	#elapsedTime: number

	constructor() {
		this.#startTime = Date.now()
		this.#elapsedTime = 0
	}

	getTime(): number {
		return this.#elapsedTime + (Date.now() - this.#startTime)
	}

	reset(): void {
		this.#startTime = Date.now()
		this.#elapsedTime = 0
	}

	stop(): void {
		this.#elapsedTime += Date.now() - this.#startTime
		this.#startTime = 0
	}

	resume(): void {
		if (this.#startTime === 0) {
			this.#startTime = Date.now()
		}
	}
}

export class TimerDisplay {
	#timer: Timer
	#displayElement: HTMLElement
	#intervalId: number | null

	constructor(timer: Timer, displayElement: HTMLElement) {
		this.#timer = timer
		this.#displayElement = displayElement
		this.#intervalId = null
	}

	start(): void {
		this.updateDisplay()
		this.#intervalId = setInterval(() => this.updateDisplay(), 1000)
	}

	stop(): void {
		if (this.#intervalId !== null) {
			clearInterval(this.#intervalId)
			this.#intervalId = null
		}
	}

	updateDisplay(): void {
		const time = this.#timer.getTime()
		const minutes = Math.floor(time / 60000)
		const seconds = Math.floor((time % 60000) / 1000)

		this.#displayElement.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`
	}
}
