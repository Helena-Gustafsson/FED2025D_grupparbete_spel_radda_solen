import "./mars.css"

type RoomData = {
	id: string
	planet: string
	title?: string
	description?: string
}

export function initMarsRoom(roomData: RoomData): void {
	const section = document.getElementById("mars-room") as HTMLElement
	const intro = document.getElementById("mars-intro") as HTMLElement
	const gameContainer = document.getElementById("mars-game") as HTMLElement
	const result = document.getElementById("mars-result") as HTMLElement

	const startBtn = document.getElementById("mars-start-btn") as HTMLElement
	const continueBtn = document.getElementById(
		"mars-continue-btn",
	) as HTMLElement

	const title = document.getElementById("mars-title") as HTMLElement
	const description = document.getElementById("mars-description") as HTMLElement

	const playBoard = document.getElementById("mars-play-board") as HTMLElement
	const scoreElement = document.getElementById("mars-score") as HTMLElement
	const timerElement = document.getElementById("mars-timer") as HTMLElement
	const finalScore = document.getElementById("mars-final-score") as HTMLElement
	const finalTime = document.getElementById("mars-final-time") as HTMLElement

	const controls = document.querySelectorAll(".controls i")

	// Visa rätt sektion
	document.querySelectorAll("main section").forEach((s) => {
		;(s as HTMLElement).style.display = "none"
	})
	section.style.display = "flex"

	// Sätt titel & beskrivning från JSON
	title.textContent = roomData.title || "Mars"
	description.textContent =
		roomData.description || "Klara spelet för att samla artefakten."

	// Dölj spel & resultat initialt
	gameContainer.style.display = "none"
	result.style.display = "none"

	startBtn.addEventListener("click", () => {
		intro.style.display = "none"
		gameContainer.style.display = "flex"
		startGame()
	})

	continueBtn.addEventListener("click", () => {
		window.dispatchEvent(
			new CustomEvent("room-complete", {
				detail: { id: roomData.id, score: score, artifactCollected: true },
			}),
		)
	})

	// ======================
	// SNAKE LOGIK
	// ======================

	let snakeX = 5,
		snakeY = 5
	let velocityX = 0,
		velocityY = 0
	let snakeBody: number[][] = []
	let foodX = 10,
		foodY = 10
	let gameOver = false
	let intervalId: number
	let score = 0
	let time = 0
	let timerId: number

	function updateFoodPosition() {
		foodX = Math.floor(Math.random() * 30) + 1
		foodY = Math.floor(Math.random() * 30) + 1
	}

	function changeDirection(e: KeyboardEvent | { key?: string }) {
		const key = "key" in e ? e.key : undefined

		if (key === "ArrowUp" && velocityY !== 1) {
			velocityX = 0
			velocityY = -1
		} else if (key === "ArrowDown" && velocityY !== -1) {
			velocityX = 0
			velocityY = 1
		} else if (key === "ArrowLeft" && velocityX !== 1) {
			velocityX = -1
			velocityY = 0
		} else if (key === "ArrowRight" && velocityX !== -1) {
			velocityX = 1
			velocityY = 0
		}
	}

	controls.forEach((btn) => {
		btn.addEventListener("click", () =>
			changeDirection({ key: btn.getAttribute("data-key") || "" }),
		)
	})

	document.addEventListener("keydown", changeDirection)

	function endGame() {
		clearInterval(intervalId)
		clearInterval(timerId)

		gameContainer.style.display = "none"
		result.style.display = "block"

		finalScore.textContent = score.toString()
		finalTime.textContent = time.toString()
	}

	function initGame() {
		if (gameOver) return endGame()

		let html = `<div class="food" style="grid-area:${foodY}/${foodX}"></div>`

		if (snakeX === foodX && snakeY === foodY) {
			updateFoodPosition()
			snakeBody.push([foodX, foodY])
			score++
			scoreElement.textContent = score.toString()
		}

		snakeX += velocityX
		snakeY += velocityY

		for (let i = snakeBody.length - 1; i > 0; i--) {
			snakeBody[i] = snakeBody[i - 1]
		}
		snakeBody[0] = [snakeX, snakeY]

		if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
			gameOver = true
		}

		for (let i = 0; i < snakeBody.length; i++) {
			html += `<div class="${
				i === 0 ? "head" : "body"
			}" style="grid-area:${snakeBody[i][1]}/${snakeBody[i][0]}"></div>`
		}

		playBoard.innerHTML = html
	}

	function startGame() {
		updateFoodPosition()
		snakeBody = [[snakeX, snakeY]]
		score = 0
		time = 0
		gameOver = false

		scoreElement.textContent = "0"
		timerElement.textContent = "Tid: 0s"

		intervalId = window.setInterval(initGame, 150)

		timerId = window.setInterval(() => {
			time++
			timerElement.textContent = `Tid: ${time}s`
		}, 1000)
	}
}
