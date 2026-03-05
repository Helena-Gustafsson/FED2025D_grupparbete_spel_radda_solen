import "./jupiter.css"

import { Timer, TimerDisplay } from "../../shared/timer"

import { globalTimer, globalTimerDisplay } from "../../global_timer"
// import { calculateScore } from "../../shared/score"
// import { saveScore, setCurrentRoom, setElapsedTime } from "../../shared/storage"
import { handleWin } from "../../shared/handle_win"

let timer: Timer
let timerDisplay: TimerDisplay
/*
# Visa Jupiter-rummet

# Visa en välkomsttext: "Välkommen till Jupiter!"
# Visa en knapp: "Starta plattformsspelet"
# Starta spelet
 - Timer startas, visa timer, nedräkning 3,2,1?

# Visa spelplanen med fyra plattformar från vänster till höger
# Placera spelaren på vänster sida
# Spelmekanik

# Spelaren kan hoppa mellan plattformarna (använd piltangenter eller knappar)
# Om spelaren ramlar ner:
 - Visa "Du ramlade! Försök igen."
# Placera spelaren tillbaka på start
# Om spelaren når högersidan:
 - Visa "Bra jobbat! Du är på andra sidan."

# Artifact-val
# Visa två artifacts (t.ex. en rymdraketvinge och en guldklimp)
# Spelaren väljer en artifact
# Om artifacten är rätt:
 - Spara artifacten som correct: true i gameState
# Om artifacten är fel: spara som fel
 - vid fel artifact får man spela om spelet eftersom slutpusslet inte går att lösa. 

# Visa en knapp: "Fortsätt till nästa rum"
# Gå vidare till nästa rum i spelet
*/

// =============================================================

export function initJupiterRoom() {
	timer = new Timer()
	// ======== Dom Elements ============
	// const jupiterSection = document.getElementById("jupiter-room")!

	// ======== HTML STRUCTURE ==========
	// 	jupiterSection.innerHTML = /* html */ `
	//   <div class="jupiter-container">

	//     <!-- DEL 1: VÄLKOMST (visas först) -->
	//     <div id="jupiter-welcome" class="jupiter-screen">
	//       <h1>🪐 Välkommen till Jupiter Jump!</h1>
	//       <p>Hoppa mellan plattformarna för att nå andra sidan och hämta objektet! Men pass på för att ramla ner i Jupiters frätande rymdlava!</p>
	//       <button id="jupiter-start-btn" class="btn-primary">Starta plattformsspelet</button>
	//     </div>

	//     <!-- DEL 2: SPEL (dold från början) -->
	//     <div id="jupiter-game" class="jupiter-screen hidden">
	//     <canvas id="jupiter-canvas" width="800" height="400"></canvas>
	//     <p>Tryck ↑ för att hoppa! Pilar för höger vänster.</p>
	//     </div>

	// 	  <div id="jupiter-game-over" class="jupiter-screen hidden">
	//       <h2>💥 Du ramlade i lavan! 💥</h2>
	//       <p>Försöker igen om 3 sekunder...</p>
	//     </div>

	//     <!-- DEL 3: ARTIFACTS (dold från början) -->
	//     <div id="jupiter-artifacts" class="jupiter-screen hidden">
	//       <h2>Bra jobbat! Du klarade Jupiter</h2>
	// 		<p>Du hittade en papperslapp med en mystisk kod!</p>
	//       </div>
	//     </div>

	//     <!-- DEL 4: RESULTAT (dold från början) -->
	//     <div id="jupiter-result" class="jupiter-screen hidden">
	//       <h2>Resultat</h2>
	//       <p>Tid: <span id="jupiter-final-time">0</span>s</p>
	//       <p>Poäng: <span id="jupiter-final-score">0</span></p>
	//       <button id="jupiter-continue-btn" class="btn-primary">Fortsätt till nästa planet! Skynda på!</button>
	//     </div>

	//   </div>
	// `
	// ======== GET ELEMENTS ===========

	const startBtn = document.getElementById("jupiter-start-btn")!
	const welcomeScreen = document.getElementById("jupiter-welcome")!
	const gameScreen = document.getElementById("jupiter-game")!

	// ======= EVENT LISTENERS =========

	startBtn.addEventListener("click", () => {
		welcomeScreen.classList.add("hidden")
		gameScreen.classList.remove("hidden")
		console.log("Spelet startar!")
		startGame()
	})

	let playerX = 20 //Spelarens position på x och y axel
	let playerY = 345
	let playerVelocityY = 0 // Spelarens hastighet uppåt/nedåt
	let gameTime = 0

	let gameWon = false

	const keys = { left: false, right: false }

	const platforms = [
		// Array med stenarna
		{ x: 0, y: 350, width: 70, height: 20 },
		{ x: 420, y: 330, width: 30, height: 20 },
		{ x: 540, y: 280, width: 30, height: 20 },
		{ x: 200, y: 300, width: 25, height: 20 },
		{ x: 755, y: 300, width: 45, height: 20, isGoal: true },
	]

	function draw() {
		const canvas = document.getElementById(
			"jupiter-canvas",
		) as HTMLCanvasElement
		const ctx = canvas.getContext("2d")! // hämta penseln för att "rita" på canvas

		ctx.clearRect(0, 0, 800, 400) // rensar canvasen från förra bild

		// ritar alla stenar med en loop
		ctx.fillStyle = "#8B4513"
		platforms.forEach((platform) => {
			ctx.fillRect(platform.x, platform.y, platform.width, platform.height)
		})

		// Grön frätande syra
		ctx.fillStyle = "#00FF00"
		ctx.fillRect(0, 380, 800, 20)

		ctx.font = "40px Arial"
		ctx.fillText("👩‍🚀", playerX, playerY) // placerar min astronaut emoji spelfigur

		// ctx.fillStyle = "yellow"
		// ctx.font = "bold 24px Arial"
		// ctx.fillText(`⏱️ Tid: ${gameTime}s`, 20, 30)
	}

	function updateTimerDisplay() {
		const timerElement = document.getElementById("jupiter-timer")!
		timerElement.textContent = `Tid: ${gameTime}s`
	}

	function gameLoop() {
		if (gameWon) return

		// Applicera gravitation (drar spelaren nedåt)
		playerVelocityY += 0.5

		// Uppdatera spelarens position baserat på hastighet
		playerY += playerVelocityY

		if (keys.right) {
			playerX += 5
		}
		if (keys.left) {
			playerX -= 5
		}

		checkPlatformCollision()

		if (playerY > 400) {
			gameOver()
		}

		if (playerX > 750 && checkPlatformCollision()) {
			winGame()
		}

		// Rita om spelet
		draw()

		// Fortsätt loopen
		requestAnimationFrame(gameLoop)
	}

	function checkPlatformCollision() {
		// botten av astronaut
		const playerBottom = playerY
		const playerLeft = playerX
		const playerRight = playerX + 40 //astronautbredd

		for (const platform of platforms) {
			// är astronaut över plattformen?
			const isAbovePlatform =
				playerRight > platform.x && playerLeft < platform.x + platform.width

			const isLanding = // landar astronaut på plattformen?
				playerBottom >= platform.y &&
				playerBottom <= platform.y + 20 &&
				playerVelocityY >= 0

			if (isAbovePlatform && isLanding) {
				playerY = platform.y
				playerVelocityY = 0
				return true // astronaut står på en plattform
			}
		}
		return false // astronaut är i luften
	}
	function gameOver() {
		gameScreen.classList.add("hidden")
		const gameOverScreen = document.getElementById("jupiter-game-over")!
		gameOverScreen.classList.remove("hidden")

		setTimeout(() => {
			gameOverScreen.classList.add("hidden")
			gameScreen.classList.remove("hidden")
			playerX = 20
			playerY = 345
			playerVelocityY = 0
		}, 3000)
	}

	function winGame() {
		gameWon = true
		// Dölj spelet
		gameScreen.classList.add("hidden")

		// Visa artifact-val
		const artifactsScreen = document.getElementById("jupiter-artifacts")!
		artifactsScreen.classList.remove("hidden")

		handleWin("jupiter", container, timer, timerDisplay)
	}

	function startGame() {
		draw() // ritar spelet när det startar
		gameLoop()

		// Starta timer - ökar varje sekund
		setInterval(() => {
			gameTime++
			updateTimerDisplay()
		}, 1000) // 1000ms = 1 sekund

		document.addEventListener("keydown", (e) => {
			if (e.key === "ArrowUp") {
				e.preventDefault()
				if (checkPlatformCollision()) {
					playerVelocityY = -12
				}
			}
			if (e.key === "ArrowRight") {
				e.preventDefault()
				keys.right = true
			}
			if (e.key === "ArrowLeft") {
				e.preventDefault()
				keys.left = true
			}
		})

		document.addEventListener("keyup", (e) => {
			if (e.key === "ArrowRight") {
				keys.right = false
			}
			if (e.key === "ArrowLeft") {
				keys.left = false
			}
		})
	}

	initDom()
}

const container = document.getElementById("jupiter-room") as HTMLElement

function startNewGame() {
	container?.querySelector(".jupiter-start-layer")?.classList.add("hidden")
	timer.reset()
	timer.start()
	timerDisplay.start()

	globalTimer.start()
	globalTimerDisplay.start()
}

function initDom() {
	timerDisplay = new TimerDisplay(
		timer,
		container.querySelector(".jupiter-timer-display") as HTMLSpanElement,
	)

	// Lägg till event listeners
	container
		.querySelector(".jupiter-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".jupiter-next-planet")
		?.addEventListener("click", markJupiterRoomCompleted)
}

// function handleWin() {
// 	timer.stop()
// 	timerDisplay.stop()

// 	globalTimer.stop()
// 	globalTimerDisplay.stop()

// 	const winLayer = container?.querySelector(".jupiter-win-layer")
// 	const finalTime = container?.querySelector(".jupiter-final-time")
// 	const finalPoints = container?.querySelector(".jupiter-final-score")

// 	const score = calculateScore(timer.getTime())

// 	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)
// 	winLayer?.classList.remove("hidden")

// 	if (finalPoints) finalPoints.textContent = score.toString()

// 	saveScore(score)

// 	setElapsedTime(globalTimer.getTime())

// 	setCurrentRoom("mars")
// }

function markJupiterRoomCompleted() {
	dispatchEvent(new Event("JUPITER_ROOM_COMPLETED"))
	document.getElementById("jupiter-room")?.classList.add("hidden")
}
