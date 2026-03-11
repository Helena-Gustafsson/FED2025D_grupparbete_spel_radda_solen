import "./jupiter.css"
import { Timer, TimerDisplay } from "../../shared/timer"
import { globalTimer, globalTimerDisplay } from "../../global_timer"
import { handleWin } from "../../shared/handle_win"

/**
 * @module JupiterRoom
 * @description Implementerar ett sidoskrollande plattformsspel med ett pixel-perfekt kamerasystem.
 * Innehåller logik för Parallax-bakgrund, Delta Time-fysik och elastiska animationer.
 */

let timer: Timer
let timerDisplay: TimerDisplay

// ================= Fysiska Egenskaper & Tillstånd =================
let lastTime = 0
let playerX = 50
let playerY = 340
let playerVelocityX = 0
let playerVelocityY = 0
let gameWon = false
let isDying = false
let coyoteCounter = 0

/** @constant {number} WORLD_WIDTH Den totala bredden på spelvärlden i pixlar. */
const WORLD_WIDTH = 1600
let currentCameraX = 0

/** @constant {number} MAX_CAMERA_SPEED Begränsar kamerans maximala förflyttning per sekund. */
const MAX_CAMERA_SPEED = 500

// Visuella parametrar för partikeleffekter
let splashX = 0
let splashActive = false
let splashTimer = 0

// Konstanter för rörelsemekanik
const GRAVITY = 1400
const JUMP_STRENGTH = -480
const ACCELERATION = 2200
const FRICTION = 2000
const MAX_SPEED = 320
const COYOTE_MAX_TIME = 0.15

const keys = { left: false, right: false }

/** @description Definition av bakgrundselement för parallax-effekt. */
const backgroundClouds = [
	{ x: 100, y: 100, size: 150, color: "#4a3b3333" },
	{ x: 500, y: 150, size: 200, color: "#5c4a3f33" },
	{ x: 900, y: 80, size: 180, color: "#4a3b3333" },
	{ x: 1400, y: 120, size: 220, color: "#5c4a3f33" },
]

/** @description Definition av spelvärldens fysiska objekt. */
const platforms = [
	{ x: 0, y: 350, width: 120, height: 20 },
	{ x: 200, y: 300, width: 80, height: 20 },
	{ x: 420, y: 330, width: 80, height: 20 },
	{ x: 580, y: 260, width: 80, height: 20 },
	{ x: 780, y: 310, width: 80, height: 20 },
	{ x: 920, y: 340, width: 60, height: 20 },
	{ x: 1050, y: 270, width: 90, height: 20 },
	{ x: 1220, y: 320, width: 80, height: 20 },
	{ x: 1380, y: 250, width: 80, height: 20 },
	{ x: 1530, y: 200, width: 70, height: 20, isGoal: true },
]

const acidHazard = {
	x: 0,
	y: 380,
	width: WORLD_WIDTH,
	height: 20,
	color: "#00FF0099",
	splashColor: "#00FF00",
}

// ================= DOM-element =================
const container = document.getElementById("jupiter-room") as HTMLElement
const canvas = document.getElementById("jupiter-canvas") as HTMLCanvasElement
const gameOverScreen = document.getElementById(
	"jupiter-game-over",
) as HTMLElement
const ctx = canvas.getContext("2d")!

/**
 * Initierar rummets komponenter och tidsmätning.
 */
export function initJupiterRoom() {
	timer = new Timer()
	initDom()
}

/**
 * Renderar bakgrundselement med reducerad rörelsehastighet (Parallax).
 * @param {number} camX - Aktuell kameraposition.
 */
function drawBackground(camX: number) {
	const parallaxFactor = 0.3
	ctx.save()
	ctx.translate(-Math.floor(camX * parallaxFactor), 0)

	backgroundClouds.forEach((cloud) => {
		ctx.fillStyle = cloud.color
		ctx.beginPath()
		ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2)
		ctx.fill()
	})
	ctx.restore()
}

/**
 * Hanterar rendering av spelvärld, aktör och kameratransformering.
 * @param {number} deltaTime - Tiden sedan föregående bildruta.
 */
function draw(deltaTime: number) {
	ctx.clearRect(0, 0, canvas.width, canvas.height)

	// Uppdatering av kamerasystem: Följer spelaren med dämpning
	if (!isDying && !gameWon) {
		const targetCameraX = playerX - canvas.width / 2
		const lerpFactor = 0.06
		let desiredMove = (targetCameraX - currentCameraX) * lerpFactor

		const maxMove = MAX_CAMERA_SPEED * deltaTime
		if (Math.abs(desiredMove) > maxMove) {
			desiredMove = maxMove * Math.sign(desiredMove)
		}

		currentCameraX += desiredMove

		if (currentCameraX < 0) currentCameraX = 0
		if (currentCameraX > WORLD_WIDTH - canvas.width) {
			currentCameraX = WORLD_WIDTH - canvas.width
		}
	}

	// Rita bakgrund med parallax-förskjutning
	drawBackground(currentCameraX)

	ctx.save()
	ctx.translate(-Math.floor(currentCameraX), 0)

	// Rendering: Miljö
	platforms.forEach((p) => {
		ctx.fillStyle = p.isGoal ? "#FFD700" : "#8B4513"
		ctx.fillRect(p.x, p.y, p.width, p.height)
	})

	// Rendering: Spelarkaraktär med elastisk skalning
	ctx.save()
	let stretch = 1,
		squash = 1
	if (playerVelocityY < 0) {
		stretch = 1 + Math.min(Math.abs(playerVelocityY) * 0.0008, 0.3)
		squash = 1 / stretch
	} else if (playerVelocityY > 0) {
		squash = 1 + Math.min(Math.abs(playerVelocityY) * 0.0006, 0.25)
		stretch = 1 / squash
	}
	ctx.translate(playerX, playerY)
	ctx.scale(squash, stretch)
	ctx.font = "30px Arial"
	ctx.textAlign = "center"
	ctx.textBaseline = "bottom"
	ctx.fillText("👩‍🚀", 0, 0)
	ctx.restore()

	// Rendering: Partikeleffekter vid syrakollision
	if (splashActive) {
		ctx.fillStyle = acidHazard.splashColor
		for (let i = -1; i <= 1; i++) {
			const offset = i * 15
			const yPos = acidHazard.y - splashTimer * 60
			ctx.fillRect(splashX + offset, yPos, 6, 6)
		}
	}

	// Rendering: Syra-yta
	ctx.fillStyle = acidHazard.color
	ctx.fillRect(acidHazard.x, acidHazard.y, acidHazard.width, acidHazard.height)

	ctx.restore()
}

/**
 * Huvudloop för beräkning av fysik och kollisionskontroll.
 * @param {number} currentTime - Systemtid i millisekunder.
 */
function gameLoop(currentTime: number) {
	if (gameWon) return

	if (lastTime === 0) lastTime = currentTime
	const deltaTime = (currentTime - lastTime) / 1000
	lastTime = currentTime

	if (splashActive) {
		splashTimer += deltaTime
		if (splashTimer > 0.6) splashActive = false
	}

	if (!isDying) {
		if (keys.right) {
			playerVelocityX += ACCELERATION * deltaTime
		} else if (keys.left) {
			playerVelocityX -= ACCELERATION * deltaTime
		} else {
			if (playerVelocityX > 0)
				playerVelocityX = Math.max(0, playerVelocityX - FRICTION * deltaTime)
			else if (playerVelocityX < 0)
				playerVelocityX = Math.min(0, playerVelocityX + FRICTION * deltaTime)
		}

		playerVelocityX = Math.max(-MAX_SPEED, Math.min(playerVelocityX, MAX_SPEED))
		playerX += playerVelocityX * deltaTime

		playerVelocityY += GRAVITY * deltaTime
		playerY += playerVelocityY * deltaTime

		let onGround = false
		for (const p of platforms) {
			const withinX = playerX > p.x - 10 && playerX < p.x + p.width + 10
			if (
				withinX &&
				playerVelocityY >= 0 &&
				playerY >= p.y &&
				playerY <= p.y + playerVelocityY * deltaTime + 5
			) {
				playerY = p.y
				playerVelocityY = 0
				onGround = true

				if (p.isGoal) {
					handleVictory()
					return
				}
			}
		}

		if (onGround) {
			coyoteCounter = COYOTE_MAX_TIME
		} else {
			coyoteCounter -= deltaTime
		}

		const margin = 15
		if (playerX < margin) playerX = margin
		if (playerX > WORLD_WIDTH - margin) playerX = WORLD_WIDTH - margin

		if (playerY > acidHazard.y + 5) {
			isDying = true
			triggerSplash()
			handleGameOver()
		}
	} else {
		playerY += 30 * deltaTime
	}

	draw(deltaTime)
	requestAnimationFrame(gameLoop)
}

/**
 * Aktiverar visuell stänkeffekt.
 */
function triggerSplash() {
	splashX = playerX
	splashActive = true
	splashTimer = 0
}

/**
 * Avslutar spelsessionen och triggar vinstlogik.
 */
function handleVictory() {
	gameWon = true

	document.removeEventListener("keydown", handleKeydown)
	document.removeEventListener("keyup", handleKeyup)

	handleWin("jupiter", container, timer, timerDisplay)
}

/**
 * Hanterar Game Over-sekvensen inklusive fördröjning.
 */
function handleGameOver() {
	setTimeout(() => {
		gameOverScreen.classList.remove("hidden")
		setTimeout(() => {
			gameOverScreen.classList.add("hidden")
			resetPlayer()
		}, 2000)
	}, 600)
}

/**
 * Återställer samtliga speltillstånd till ursprungsläget.
 */
function resetPlayer() {
	playerX = 50
	playerY = 340
	playerVelocityX = 0
	playerVelocityY = 0
	currentCameraX = 0
	gameWon = false
	isDying = false
	coyoteCounter = 0
	lastTime = 0
	splashActive = false
}

// ================= Event Handlers =================

function handleKeydown(ev: KeyboardEvent) {
	if (ev.key === "ArrowUp" || ev.key === " ") {
		ev.preventDefault()
		if (coyoteCounter > 0 && !isDying) {
			playerVelocityY = JUMP_STRENGTH
			coyoteCounter = 0
		}
	}
	if (ev.key === "ArrowRight") keys.right = true
	if (ev.key === "ArrowLeft") keys.left = true
}

function handleKeyup(ev: KeyboardEvent) {
	if (ev.key === "ArrowRight") keys.right = false
	if (ev.key === "ArrowLeft") keys.left = false
}

/**
 * Startar en ny spelsession.
 */
function startNewGame() {
	container?.querySelector(".jupiter-start-layer")?.classList.add("hidden")
	container
		?.querySelectorAll(".invisible")
		.forEach((el) => el.classList.remove("invisible"))

	resetPlayer()
	timer.reset()
	timer.start()
	timerDisplay.start()
	globalTimer.start()
	globalTimerDisplay.start()
	document.querySelector(".global-timer")?.classList.remove("invisible")
	document.addEventListener("keydown", handleKeydown)
	document.addEventListener("keyup", handleKeyup)
	requestAnimationFrame(gameLoop)
}

/**
 * Kopplar logik till användargränssnittets element.
 */
function initDom() {
	timerDisplay = new TimerDisplay(
		timer,
		container.querySelector(".jupiter-timer-display") as HTMLSpanElement,
	)
	container
		.querySelector(".jupiter-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".jupiter-next-planet")
		?.addEventListener("click", markJupiterRoomCompleted)
}

/**
 * Slutför banan och meddelar systemet.
 */
function markJupiterRoomCompleted() {
	dispatchEvent(new Event("JUPITER_ROOM_COMPLETED"))
	document.getElementById("jupiter-room")?.classList.add("hidden")
}
