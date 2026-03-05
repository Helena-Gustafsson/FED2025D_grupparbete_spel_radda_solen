import "./mars.css"

import { Timer, TimerDisplay } from "../../shared/timer"

import { globalTimer, globalTimerDisplay } from "../../global_timer"
// import { calculateScore } from "../../shared/score"
// import { saveScore, setCurrentRoom, setElapsedTime } from "../../shared/storage"
import { handleWin } from "../../shared/handle_win"

let timer: Timer
let timerDisplay: TimerDisplay

// type RoomData = {
// 	id: string
// 	planet: string
// 	title?: string
// 	description?: string
// }

export function initMarsRoom(): void {
	timer = new Timer()

	const section = document.getElementById("mars-room") as HTMLElement
	// const intro = document.getElementById("mars-intro") as HTMLElement
	const gameContainer = document.getElementById("mars-game") as HTMLElement
	// const result = document.getElementById("mars-result") as HTMLElement

	const startBtn = document.querySelector(".mars-start-trigger") as HTMLElement
	// const continueBtn = document.getElementById(
	// 	"mars-continue-btn",
	// ) as HTMLElement

	// const title = document.getElementById("mars-title") as HTMLElement
	// const description = document.getElementById("mars-description") as HTMLElement

	const playBoard = document.getElementById("mars-play-board") as HTMLElement
	const scoreElement = document.getElementById("mars-score") as HTMLElement
	const timerElement = document.getElementById("mars-timer") as HTMLElement
	// const finalScore = document.getElementById("mars-final-score") as HTMLElement
	// const finalTime = document.getElementById("mars-final-time") as HTMLElement

	const controls = document.querySelectorAll(".controls i")

	// ======================
	// VARIABLER (SNAKE LOGIK)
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

	// Visa rätt sektion
	// document.querySelectorAll("main section").forEach((s) => {
	// 	// ;(s as HTMLElement).style.display = "none"
	// })
	section.style.display = "flex"

	// title.textContent = roomData.title || "Mars"
	// description.textContent =
	// 	roomData.description || "Klara spelet för att få artefakten."

	// gameContainer.style.display = "none"
	// result.style.display = "none"

	// ======================
	// FUNKTIONER
	// ======================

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

	function resetGameState() {
		snakeX = 5
		snakeY = 5
		velocityX = 0
		velocityY = 0
		snakeBody = [[snakeX, snakeY]]
		score = 0
		time = 0
		gameOver = false
		scoreElement.textContent = "0"
		timerElement.textContent = "Tid: 0s"
		updateFoodPosition()
	}

	function endGame() {
		clearInterval(intervalId)
		clearInterval(timerId)

		let overlay = document.getElementById("mars-retry-overlay")
		if (!overlay) {
			overlay = document.createElement("div")
			overlay.id = "mars-retry-overlay"
			gameContainer.appendChild(overlay)
		}
		overlay.style.display = "flex"

		let countdown = 3
		overlay.innerHTML = `<div class="retry-content">
            <p>Attans, du krockade med väggen...</p>
            <p>Testa igen om: <strong>${countdown}</strong> sekunder</p>
        </div>`

		const retryInterval = setInterval(() => {
			countdown--
			if (countdown > 0) {
				overlay!.innerHTML = `<div class="retry-content">
                    <p>Attans, du krockade med väggen...</p>
                    <p>Testa igen om: <strong>${countdown}</strong> sekunder</p>
                </div>`
			} else {
				clearInterval(retryInterval)
				overlay!.style.display = "none"
				startGame()
			}
		}, 1000)
	}

	// function winGame() {
	// 	clearInterval(intervalId)
	// 	clearInterval(timerId)

	// 	let winOverlay = document.getElementById("mars-win-overlay")
	// 	if (!winOverlay) {
	// 		winOverlay = document.createElement("div")
	// 		winOverlay.id = "mars-win-overlay"
	// 		gameContainer.appendChild(winOverlay)
	// 	}

	// 	winOverlay.style.display = "flex"
	// 	winOverlay.innerHTML = `
	//       <div class="win-content">
	//           <h2>Snyggt jobbat!</h2>
	//           <p>Du klarade utmaningen och får nu <strong>${score}</strong> marsbars.</p>
	//           <button id="mars-win-next-btn">Gå vidare till nästa spel</button>
	//       </div>`

	// 	document
	// 		.getElementById("mars-win-next-btn")
	// 		?.addEventListener("click", () => {
	// 			// Dölj vinst-overlay innan vi går vidare
	// 			winOverlay!.style.display = "none"

	// 			// Visa resultatskärmen
	// 			gameContainer.style.display = "none"
	// 			// result.style.display = "block"
	// 			finalScore.textContent = score.toString()
	// 			finalTime.textContent = time.toString()

	// 			markMarsRoomCompleted()
	// 			// window.dispatchEvent(
	// 			// 	new CustomEvent("room-complete", {
	// 			// 		detail: { id: roomData.id, score: score, artifactCollected: true },
	// 			// 	}),
	// 			// )
	// 		})
	// }

	function initGame() {
		if (gameOver) return endGame()

		// 1. Ritar maten (Energikapseln)
		let html = `<div class="food" style="grid-area:${foodY}/${foodX}"></div>`

		// 2. Kontrollera om drönaren samlar energi
		if (snakeX === foodX && snakeY === foodY) {
			updateFoodPosition()
			snakeBody.push([foodX, foodY])
			score++
			scoreElement.textContent = score.toString()

			if (score >= 2) {
				// winGame()

				clearInterval(intervalId)
				handleWin("mars", container, timer, timerDisplay)
				return
			}
		}

		// 3. Uppdatera position
		snakeX += velocityX
		snakeY += velocityY

		// Flytta drönarens kroppsdelar
		for (let i = snakeBody.length - 1; i > 0; i--) {
			snakeBody[i] = [...snakeBody[i - 1]]
		}
		snakeBody[0] = [snakeX, snakeY]

		// 4. Kontrollera kollision med stationens väggar
		if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
			gameOver = true
		}

		// 5. RENDERA DRÖNAREN OCH SKAPA RYGGLINJEN
		for (let i = 0; i < snakeBody.length; i++) {
			// Kolla själv-kollision
			if (
				i !== 0 &&
				snakeBody[0][1] === snakeBody[i][1] &&
				snakeBody[0][0] === snakeBody[i][0]
			) {
				gameOver = true
			}

			let extraClass = ""
			// Rygglinje-logik: Titta på segmentet framför (närmare huvudet)
			if (i > 0) {
				const current = snakeBody[i]
				const prev = snakeBody[i - 1]

				if (prev[0] > current[0]) extraClass = "connect-right"
				else if (prev[0] < current[0]) extraClass = "connect-left"
				else if (prev[1] > current[1])
					extraClass = "connect-bottom" //
				else if (prev[1] < current[1]) extraClass = "connect-top"
			}

			// Huvud = head, Kropp = body + riktning för ryggraden
			const typeClass = i === 0 ? "head" : `body ${extraClass}`
			html += `<div class="${typeClass}" style="grid-area:${snakeBody[i][1]}/${snakeBody[i][0]}"></div>`
		}

		// 6. Uppdatera spelplanen
		playBoard.innerHTML = html
	}
	function startGame() {
		resetGameState()
		intervalId = window.setInterval(initGame, 150)
		timerId = window.setInterval(() => {
			time++
			timerElement.textContent = `Tid: ${time}s`
		}, 1000)
	}

	// ======================
	// EVENT LISTENERS (Dessa måste ligga utanför funktionerna ovan)
	// ======================
	startBtn.onclick = () => {
		// intro.style.display = "none"
		gameContainer.style.display = "flex"
		startGame()
		startNewGame()
	}

	// continueBtn.onclick = () => {
	// 	if (score >= 20) {
	// 		gameContainer.style.display = "none"
	// 		// result.style.display = "block"
	// 		finalScore.textContent = score.toString()
	// 		finalTime.textContent = time.toString()
	// 	} else {
	// 		alert(
	// 			`Du behöver äta minst 20 marbars för att gå vidare! (Du har: ${score})`,
	// 		)
	// 	}
	// }

	controls.forEach((btn) => {
		btn.addEventListener("click", () =>
			changeDirection({ key: btn.getAttribute("data-key") || "" }),
		)
	})

	document.addEventListener("keydown", changeDirection)

	initDom()
}

//function initDom():void {'

const container = document.getElementById("mars-room") as HTMLElement

function startNewGame() {
	container?.querySelector(".mars-start-layer")?.classList.add("hidden")
	timer.reset()
	timer.start()
	timerDisplay.start()

	globalTimer.start()
	globalTimerDisplay.start()
}

function initDom() {
	timerDisplay = new TimerDisplay(
		timer,
		container.querySelector(".mars-timer-display") as HTMLSpanElement,
	)

	// Lägg till event listeners
	// container
	// 	.querySelector(".mars-start-trigger")
	// 	?.addEventListener("click", startNewGame)
	container
		.querySelector(".mars-next-planet")
		?.addEventListener("click", markMarsRoomCompleted)
}

// function handleWin() {
// 	timer.stop()
// 	timerDisplay.stop()

// 	globalTimer.stop()
// 	globalTimerDisplay.stop()

// 	const winLayer = container?.querySelector(".mars-win-layer")
// 	const finalTime = container?.querySelector(".mars-final-time")
// 	const finalScore = container?.querySelector(".mars-final-score")

// 	const score = calculateScore(timer.getTime())

// 	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)
// 	winLayer?.classList.remove("hidden")

// 	if (finalScore) finalScore.textContent = score.toString()

// 	saveScore(score)

// 	setElapsedTime(globalTimer.getTime())

// 	setCurrentRoom("earth")
// }

function markMarsRoomCompleted() {
	dispatchEvent(new Event("MARS_ROOM_COMPLETED"))
	document.getElementById("mars-room")?.classList.add("hidden")
}
