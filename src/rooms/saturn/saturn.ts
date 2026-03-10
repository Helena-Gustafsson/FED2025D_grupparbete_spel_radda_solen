import "./saturn.css"
import shipUrl from "./ship.svg"
import rockurl from "./rock.svg"
import backgroundUrl from "./space.jpg"
import { Timer, TimerDisplay } from "../../shared/timer"
import { globalTimer, globalTimerDisplay } from "../../global_timer"
import { handleWin } from "../../shared/handle_win"

let timer: Timer
let timerDisplay: TimerDisplay

const backgroundImg = new Image()
backgroundImg.src = backgroundUrl

// board
const TILE_SIZE = 41
const ROWS = 16
const COLUMNS = 16

const board = document.getElementById("saturn-board") as HTMLCanvasElement
const context = board.getContext("2d") as CanvasRenderingContext2D | null
if (!context) throw new Error("No 2D context")

board.width = TILE_SIZE * COLUMNS
board.height = TILE_SIZE * ROWS

// ship
interface IShip {
	width: number
	height: number
	x_pos: number
	y_pos: number
}

const ship: IShip = {
	width: TILE_SIZE * 4,
	height: TILE_SIZE * 2,
	x_pos: board.width / 2 - TILE_SIZE,
	y_pos: board.height - TILE_SIZE * 2,
}

let shipImg: HTMLImageElement
const shipVelocityX = TILE_SIZE // skeppets moving speed

interface IRock {
	image: HTMLImageElement
	width: number
	height: number
	x_pos: number
	y_pos: number
	alive: boolean
}

// rocks
const rockArray: IRock[] = []
const rockWidth = TILE_SIZE
const rockHeight = TILE_SIZE
const rockX = TILE_SIZE
const rockY = TILE_SIZE
let rockImg: HTMLImageElement

const rockRows = 2
const rockColumns = 13
let rockVelocityX = 60 // pixlar per sekund

// bullets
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

function handleRestartKey(e: KeyboardEvent) {
	if (gameOver && e.code === "Enter" && !victory) {
		resetGame()
		startGame()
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
			context.drawImage(
				shipImg,
				ship.x_pos,
				ship.y_pos,
				ship.width,
				ship.height,
			)
		}

		shipImg.onerror = (err) => {
			console.error("Image failed to load", err)
		}

		shipImg.src = shipUrl
	}

	document.addEventListener("keydown", moveShip)
	document.addEventListener("keydown", shoot)
	document.addEventListener("keydown", handleRestartKey)

	initDom()
}

function startGame() {
	started = true
	// skapar nya stenar och bullets varje gång spelet startas
	rockImg = new Image()
	rockImg.src = rockurl
	rockArray.length = 0
	bulletArray.length = 0
	ship.x_pos = board.width / 2 - TILE_SIZE
	rockVelocityX = 60

	createRocks()

	lastTime = 0
	startClock()

	requestAnimationFrame(update)
}

function resetGame() {
	gameOver = false
	victory = false

	rockArray.length = 0
	bulletArray.length = 0
	ship.x_pos = board.width / 2 - TILE_SIZE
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
		minX = Math.min(minX, rock.x_pos)
		maxX = Math.max(maxX, rock.x_pos)
	}
	if (minX !== Infinity) {
		if (minX + moveAmount < 0 || maxX + moveAmount + rockWidth > board.width) {
			hitEdge = true
		}
	}

	if (hitEdge) {
		rockVelocityX *= -1
		for (let j = 0; j < rockArray.length; j++) {
			rockArray[j].y_pos += rockHeight // Flytta ner alla stenar när dom når kanten
		}
	} else {
		for (const rock of rockArray) {
			if (!rock.alive) continue
			rock.x_pos += moveAmount
		}
	}

	for (const rock of rockArray) {
		if (rock.alive && rock.y_pos >= ship.y_pos) {
			gameOver = true
		}
	}
	// bullets
	for (let i = 0; i < bulletArray.length; i++) {
		const bullet = bulletArray[i]
		bullet.y += bulletVelocityY * deltaTime

		// bullet collision med stenarna
		for (let j = 0; j < rockArray.length; j++) {
			const rock = rockArray[j]
			if (!bullet.used && rock.alive && detectCollision(bullet, rock)) {
				bullet.used = true
				rock.alive = false
			}
		}
	}

	// check for victory, don't draw the last bullet
	const anyAliveAfter = rockArray.some((r) => r.alive)
	if (!anyAliveAfter && rockArray.length > 0) {
		if (wave === 1) {
			// lägt till en till våg med stenar, ska fixa lite med
			wave = 2
			rockArray.length = 0
			bulletArray.length = 0

			createRocks()
		} else {
			victory = true
			gameOver = true
			bulletArray.length = 0
		}
	}

	context.clearRect(0, 0, board.width, board.height) // Rensar skeppet på sidorna

	// skojigare bakgrund ist för svart
	context.drawImage(backgroundImg, 0, 0, board.width, board.height)

	// Ritar skeppet igen på den nya positionen
	if (shipImg) {
		context.drawImage(shipImg, ship.x_pos, ship.y_pos, ship.width, ship.height)
	}

	for (let i = 0; i < rockArray.length; i++) {
		const rock = rockArray[i]
		if (!rock.alive) {
			continue
		}

		context.drawImage(
			rock.image,
			rock.x_pos,
			rock.y_pos,
			rock.width,
			rock.height,
		)
	}

	for (let i = 0; i < bulletArray.length; i++) {
		const bullet = bulletArray[i]
		if (!bullet.used) {
			context.fillStyle = "yellow"
			context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height)
		}
	}

	// clear bullets
	while (
		bulletArray.length > 0 &&
		(bulletArray[0].used || bulletArray[0].y < 0)
	) {
		bulletArray.shift()
	}

	if (gameOver) {
		context.fillStyle = "orange"
		context.font = "32px courier"
		context.textAlign = "center"
		const msg = victory ? "" : "Åh nej, du blev träffad!"
		context.fillText(msg, board.width / 2, 60, board.width - 20)

		if (!victory) {
			context.font = "20px courier"
			context.fillText(
				"Tryck enter för att försöka igen",
				board.width / 2,
				100,
				board.width - 20,
			)
		}

		stopClock()

		if (victory) {
			handleWin("saturn", container, timer, timerDisplay)
		}
	} else {
		requestAnimationFrame(update)
	}
}

function moveShip(e: KeyboardEvent) {
	if (!started || gameOver) return

	if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
		e.preventDefault() // Hindrar sidan från att flyttas höger/vänster
	}

	if (e.code == "ArrowLeft" && ship.x_pos - shipVelocityX >= 0) {
		ship.x_pos -= shipVelocityX // Move left one tile, men inte längre än utanför bilden
	} else if (
		e.code == "ArrowRight" &&
		ship.x_pos + shipVelocityX + ship.width <= board.width
	) {
		ship.x_pos += shipVelocityX // Move right  one tile, men inte längre än utanför bild
	}
}

function createRocks() {
	for (let c = 0; c < rockColumns; c++) {
		for (let r = 0; r < rockRows; r++) {
			const rock: IRock = {
				image: rockImg,
				x_pos: rockX + c * rockWidth,
				y_pos: rockY + r * rockHeight,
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

	// gör så att det inte går att håller nere space och skjuta ett streck
	if (e.repeat) return

	if (e.code === "Space") {
		e.preventDefault() // Hindrar space från att scrolla sidan

		//shoot
		const bullet = {
			x: ship.x_pos + (ship.width * 20) / 41,
			y: ship.y_pos,
			width: TILE_SIZE / 8,
			height: TILE_SIZE / 2,
			used: false,
		}
		bulletArray.push(bullet)
	}
}

function detectCollision(bullet: IBullet, rock: IRock) {
	return (
		bullet.x < rock.x_pos + rock.width && // a's top left corner dosen't reach b's top right corner
		bullet.x + bullet.width > rock.x_pos && // a's top right corner passes b's top left corner
		bullet.y < rock.y_pos + rock.height && // a's top left corner dosen't reach b's bottom left corner
		bullet.y + bullet.height > rock.y_pos // a's bottom left corner passes b's top left corner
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
