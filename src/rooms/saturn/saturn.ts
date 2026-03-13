import "./saturn.css"
import shipUrl from "./ship.svg"
import rockurl from "./rock.svg"
import backgroundUrl from "./space.jpg"
import { Timer, TimerDisplay } from "../../shared/timer"
import { globalTimer, globalTimerDisplay } from "../../global_timer"
import { handleWin } from "../../shared/handle_win"

let timer: Timer
let timerDisplay: TimerDisplay
let restartScheduled = false
let showingWaveText = false
let waveTextTimer = 0

const backgroundImg = new Image()
backgroundImg.src = backgroundUrl

// Canvasen

const COLUMNS = 16

const board = document.getElementById("saturn-board") as HTMLCanvasElement
const context = board.getContext("2d") as CanvasRenderingContext2D | null
if (!context) throw new Error("No 2D context")

board.width = 630
board.height = 630

const TILE_SIZE = board.width / COLUMNS

// Skepp
interface IShip {
	width: number
	height: number
	xPos: number
	yPos: number
}

const ship: IShip = {
	width: TILE_SIZE * 2,
	height: TILE_SIZE * 2,
	xPos: board.width / 2 - TILE_SIZE,
	yPos: board.height - TILE_SIZE * 2,
}

let shipImg: HTMLImageElement
const shipVelocityX = TILE_SIZE // Skeppets hastighet

interface IRock {
	image: HTMLImageElement
	width: number
	height: number
	xPos: number
	yPos: number
	alive: boolean
}

const rockColumns = 14
let rockVelocityX = 60 // Pixlar per sekund

// Stenar
const rockArray: IRock[] = []
const rockWidth = TILE_SIZE
const rockHeight = TILE_SIZE
const rockX = (board.width - rockColumns * rockWidth) / 2
const rockY = TILE_SIZE
let rockImg: HTMLImageElement

// Skott
interface IBullet {
	x: number
	y: number
	width: number
	height: number
	used: boolean
}

const bulletArray: IBullet[] = []
const bulletVelocityY = -300 // Hastighet på kulorna, negativt för att gå uppåt

let gameOver = false
let victory = false
let started = false
let wave = 1

let timerInterval: number | null = null
let seconds = 0

function updateTimerDisplay() {
	const min = Math.floor(seconds / 60)
	const sec = seconds % 60
	const el = document.getElementById("saturn-timer")
	if (el) el.textContent = `Tid: ${min}:${sec.toString().padStart(2, "0")}`
}

function startClock() {
	seconds = 0
	updateTimerDisplay()
	timerInterval = window.setInterval(() => {
		seconds++
		updateTimerDisplay()
	}, 1000)
}

function stopClock() {
	if (timerInterval !== null) {
		clearInterval(timerInterval)
		timerInterval = null
	}
}

export function initSaturnRoom() {
	timer = new Timer()

	const canvas = document.getElementById(
		"saturn-board",
	) as HTMLCanvasElement | null

	if (!canvas) {
		console.error("Canvas element not found")
		return
	}

	if (context) {
		context.fillStyle = "black"
		context.fillRect(0, 0, canvas.width, canvas.height)

		shipImg = new Image()

		shipImg.onload = () => {
			console.log("Image loaded successfully")
			context.drawImage(shipImg, ship.xPos, ship.yPos, ship.width, ship.height)
		}

		shipImg.onerror = (err) => {
			console.error("Image failed to load", err)
		}

		shipImg.src = shipUrl
	}

	document.addEventListener("keydown", moveShip)
	document.addEventListener("keydown", shoot)

	initDom()
}

function startGame() {
	started = true
	wave = 1
	// skapar nya stenar och skott varje gång spelet startas
	rockImg = new Image()
	rockImg.src = rockurl
	rockArray.length = 0
	bulletArray.length = 0
	ship.xPos = board.width / 2 - TILE_SIZE
	rockVelocityX = 60

	createRocks()

	lastTime = 0
	startClock()

	requestAnimationFrame(update)
}

function resetGame() {
	gameOver = false
	victory = false
	wave = 1

	rockArray.length = 0
	bulletArray.length = 0
	ship.xPos = board.width / 2 - TILE_SIZE
	rockVelocityX = 60

	stopClock()
	seconds = 0
	updateTimerDisplay()

	createRocks()
}

let lastTime = 0

function update(time: number) {
	const deltaTime = lastTime ? (time - lastTime) / 1000 : 0
	lastTime = time

	if (!context) return

	let hitEdge = false
	const moveAmount = rockVelocityX * deltaTime

	let minX = Infinity
	let maxX = -Infinity
	for (const rock of rockArray) {
		if (!rock.alive) continue
		minX = Math.min(minX, rock.xPos)
		maxX = Math.max(maxX, rock.xPos)
	}
	if (minX !== Infinity) {
		if (minX + moveAmount < 0 || maxX + moveAmount + rockWidth > board.width) {
			hitEdge = true
		}
	}

	if (hitEdge) {
		rockVelocityX *= -1
		for (let j = 0; j < rockArray.length; j++) {
			rockArray[j].yPos += rockHeight // Flytta ner alla stenar när de når kanten
		}
	} else {
		for (const rock of rockArray) {
			if (!rock.alive) continue
			rock.xPos += moveAmount
		}
	}

	for (const rock of rockArray) {
		if (rock.alive && rock.yPos >= ship.yPos) {
			gameOver = true
		}
	}
	// Skotten
	for (let i = 0; i < bulletArray.length; i++) {
		const bullet = bulletArray[i]
		bullet.y += bulletVelocityY * deltaTime

		// Skott-kollision med stenarna
		for (let j = 0; j < rockArray.length; j++) {
			const rock = rockArray[j]
			if (!bullet.used && rock.alive && detectCollision(bullet, rock)) {
				bullet.used = true
				rock.alive = false
			}
		}
	}

	// Kollar efter vinst, för att inte rita sista skottet
	const anyAliveAfter = rockArray.some((r) => r.alive)
	if (!anyAliveAfter && rockArray.length > 0) {
		if (wave === 1) {
			// En till våg med stenarx2 + snabbare hastighet
			wave = 2
			rockVelocityX = 90

			showingWaveText = true
			waveTextTimer = 1 // Texten visas i 1 sekund

			rockArray.length = 0
			bulletArray.length = 0
		} else {
			victory = true
			gameOver = true
			bulletArray.length = 0
		}
	}

	context.clearRect(0, 0, board.width, board.height) // Rensar skeppet på sidorna

	// Skojigare bakgrund ist för svart
	context.drawImage(backgroundImg, 0, 0, board.width, board.height)

	// Ritar skeppet igen på den nya positionen
	if (shipImg) {
		context.drawImage(shipImg, ship.xPos, ship.yPos, ship.width, ship.height)
	}

	for (let i = 0; i < rockArray.length; i++) {
		const rock = rockArray[i]
		if (!rock.alive) {
			continue
		}

		context.drawImage(rock.image, rock.xPos, rock.yPos, rock.width, rock.height)
	}

	for (let i = 0; i < bulletArray.length; i++) {
		const bullet = bulletArray[i]
		if (!bullet.used) {
			context.fillStyle = "yellow"
			context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height)
		}
	}

	// Rensar skotten
	while (
		bulletArray.length > 0 &&
		(bulletArray[0].used || bulletArray[0].y < 0)
	) {
		bulletArray.shift()
	}

	if (gameOver) {
		const line1 = "Åh nej, du blev träffad!"
		const line2 = "Försök igen om 3 sekunder..."

		context.fillStyle = "orange"
		context.textAlign = "center"
		context.font = "bold 40px Courier New"
		context.fillText(line1, board.width / 2, 60)
		context.font = "bold 30px Courier New"
		context.fillText(line2, board.width / 2, 100)

		stopClock()

		if (victory) {
			handleWin("saturn", container, timer, timerDisplay)
		} else if (!restartScheduled) {
			restartScheduled = true
			setTimeout(() => {
				resetGame()
				restartScheduled = false
				startGame()
			}, 3000)
		}
	} else {
		if (showingWaveText) {
			context.fillStyle = "yellow"
			context.font = "40px courier"
			context.textAlign = "center"
			context.textBaseline = "middle"
			context.fillText("Våg två av stenar!", board.width / 2, board.height / 2)

			waveTextTimer -= deltaTime

			if (waveTextTimer <= 0) {
				showingWaveText = false
				createRocks()
			}
		}

		requestAnimationFrame(update)
	}
}

function moveShip(e: KeyboardEvent) {
	if (!started || gameOver) return

	if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
		e.preventDefault()
	}

	if (e.code == "ArrowLeft" && ship.xPos - shipVelocityX >= 0) {
		ship.xPos -= shipVelocityX // Flyttar en tile vänster, men inte längre än utanför bilden
	} else if (
		e.code == "ArrowRight" &&
		ship.xPos + shipVelocityX + ship.width <= board.width
	) {
		ship.xPos += shipVelocityX // Flyttar en tile göger, men inte längre än utanför bild
	}
}

function createRocks() {
	const rows = wave === 1 ? 2 : 4

	for (let c = 0; c < rockColumns; c++) {
		for (let r = 0; r < rows; r++) {
			const rock: IRock = {
				image: rockImg,
				xPos: rockX + c * rockWidth,
				yPos: rockY + r * rockHeight,
				width: rockWidth,
				height: rockHeight,
				alive: true,
			}
			rockArray.push(rock)
		}
	}
}

function shoot(e: KeyboardEvent) {
	if (!started || gameOver) return

	// Gör så att det inte går att håller nere space för att skjuta ett streck
	if (e.repeat) return

	if (e.code === "Space") {
		e.preventDefault()

		// Skott
		const bullet = {
			x: ship.xPos + ship.width / 2 - TILE_SIZE / 16,
			y: ship.yPos,
			width: TILE_SIZE / 8,
			height: TILE_SIZE / 2,
			used: false,
		}
		bulletArray.push(bullet)
	}
}

function detectCollision(bullet: IBullet, rock: IRock) {
	return (
		bullet.x < rock.xPos + rock.width &&
		bullet.x + bullet.width > rock.xPos &&
		bullet.y < rock.yPos + rock.height &&
		bullet.y + bullet.height > rock.yPos
	)
}

const container = document.getElementById("saturn-room") as HTMLElement

function startNewGame() {
	container?.querySelector(".saturn-start-layer")?.classList.add("hidden")
	container
		?.querySelectorAll(".invisible")
		.forEach((el) => el.classList.remove("invisible"))

	timer.reset()
	timer.start()
	timerDisplay.start()

	globalTimer.start()
	globalTimerDisplay.start()
	document.querySelector(".global-timer")?.classList.remove("invisible")

	startGame()
}

function initDom() {
	timerDisplay = new TimerDisplay(
		timer,
		container.querySelector(".saturn-timer-display") as HTMLSpanElement,
	)

	container
		.querySelector(".saturn-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".saturn-next-planet")
		?.addEventListener("click", markSaturnRoomCompleted)
}

function markSaturnRoomCompleted() {
	dispatchEvent(new Event("SATURN_ROOM_COMPLETED"))
	document.getElementById("saturn-room")?.classList.add("hidden")
}
