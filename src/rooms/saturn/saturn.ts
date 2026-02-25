import "./saturn.css"
import shipUrl from "./ship.svg"
import rockurl from "./rock.svg"
import backgroundUrl from "./space.jpg"

let backgroundImg = new Image()
backgroundImg.src = backgroundUrl

//board
const tileSize = 32
const rows = 16
const columns = 16

const board = document.getElementById("board") as HTMLCanvasElement
const context = board.getContext("2d")
if (!context) throw new Error("No 2D context")

board.width = tileSize * columns
board.height = tileSize * rows

// ship
interface Ship {
	width: number
	height: number
	x_pos: number
	y_pos: number
}

const ship: Ship = {
	width: tileSize * 2,
	height: tileSize,
	x_pos: board.width / 2 - tileSize,
	y_pos: board.height - tileSize * 2,
}

let shipImg: HTMLImageElement
let shipVelocityX = tileSize // Ship moving speed

interface Rock {
	image: HTMLImageElement
	width: number
	height: number
	x_pos: number
	y_pos: number
	alive: boolean
}

// rocks
const rockArray: Rock[] = []
const rockWidth = tileSize
const rockHeight = tileSize
const rockX = tileSize
const rockY = tileSize
let rockImg: HTMLImageElement

const rockRows = 2
const rockColumns = 13
let rockCount = 0 // Antal stenar att skjuta ner
const rockVelocityY = 1
let rockVelocityX = 1

// bullets
interface Bullet {
	x: number
	y: number
	width: number
	height: number
	used: boolean
}

let bulletArray: Bullet[] = []
let bulletVelocityY = -10 // Hastighet på kulorna

let gameOver = false

export function initSaturnRoom(roomData) {
	const canvas = document.getElementById("board") as HTMLCanvasElement | null

	if (!canvas) {
		console.error("Canvas element not found")
		return
	}

	const context = canvas.getContext("2d") as CanvasRenderingContext2D | null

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
			console.log("Tried loading:", shipImg.src)
		}

		shipImg.src = shipUrl
	}

	rockImg = new Image()
	rockImg.src = rockurl
	createRocks()

	requestAnimationFrame(update)
	document.addEventListener("keydown", moveShip)
	document.addEventListener("keyup", shoot)
	document.addEventListener("keydown", function (e) {
		if (gameOver && e.code === "Enter") {
			resetGame()
		}
	})
}

function update() {
	requestAnimationFrame(update)

	if (gameOver) {
		drawGameOver()
		return
	}

	context.clearRect(0, 0, board.width, board.height) // Rensar skeppet på sidorna

	// skojigare bakgrund ist för svart
	context.drawImage(backgroundImg, 0, 0, board.width, board.height)

	/* context.fillStyle = "black"
	context.fillRect(0, 0, board.width, board.height) */

	// Ritar skeppet igen på den nya positionen
	if (shipImg) {
		context.drawImage(shipImg, ship.x_pos, ship.y_pos, ship.width, ship.height)
	}

	// Ritar stenarana
	for (let i = 0; i < rockArray.length; i++) {
		let rock = rockArray[i]

		if (rock.alive) {
			rock.x_pos += rockVelocityX

			if (rock.x_pos + rock.width >= board.width || rock.x_pos <= 0) {
				rockVelocityX *= -1
				rock.x_pos += rockVelocityX * 2 // Byt riktning om stenen når kanterna

				for (let j = 0; j < rockArray.length; j++) {
					rockArray[j].y_pos += rockHeight // Flytta ner alla stenar när dom når kanten
				}
			}

			context.drawImage(
				rock.image,
				rock.x_pos,
				rock.y_pos,
				rock.width,
				rock.height,
			)

			if (rock.y_pos >= ship.y_pos) {
				gameOver = true
			}
		}
	}
	// bullets
	for (let i = 0; i < bulletArray.length; i++) {
		let bullet = bulletArray[i]
		bullet.y += bulletVelocityY
		context.fillStyle = "yellow"
		context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height)

		//bullet collision med stenarna
		for (let j = 0; j < rockArray.length; j++) {
			let rock = rockArray[j]
			if (!bullet.used && rock.alive && detectCollision(bullet, rock)) {
				bullet.used = true
				rock.alive = false
				rockCount--
			}
		}
	}

	// clear bullets
	while (
		bulletArray.length > 0 &&
		(bulletArray[0].used || bulletArray[0].y < 0)
	) {
		bulletArray.shift() // removes the first element of te array
	}

	// Vill jag ha olika nivåer? Börjar med x-antal stenar, skjutern man ner kommer dubbelt så många?
	// next level lägger jag isf till här

	if (gameOver) {
		context.fillStyle = "yellow"
		context.font = "32px courier"
		context.textAlign = "center"
		context.fillText("Tiden tog slut!", board.width / 2, 60)

		context.font = "20px courier"
		context.fillText("Tryck enter för att försöka igen", board.width / 2, 90)
	}

	window.dispatchEvent(
		new CustomEvent("room-complete", {
			detail: {
				id: roomData.id,
				score: finalScore,
				artifactCollected: true,
			},
		}),
	)
}

function moveShip(e: KeyboardEvent) {
	if (gameOver) {
		return
	}

	if (e.code == "ArrowLeft" && ship.x_pos - shipVelocityX >= 0) {
		ship.x_pos -= shipVelocityX // Movel left one tile, men inte längre än utanför bilden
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
			let rock: Rock = {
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
	rockCount = rockArray.length
}

function shoot(e: KeyboardEvent) {
	if (gameOver) {
		return
	}

	if (e.code == "Space") {
		//dhoot (får se om jag ändrar tillbaka till att skjua med space ist för pilupp)
		let bullet = {
			x: ship.x_pos + (ship.width * 15) / 32,
			y: ship.y_pos,
			width: tileSize / 8,
			height: tileSize / 2,
			used: false,
		}
		bulletArray.push(bullet)
	}
}

function detectCollision(a, b) {
	return (
		a.x < b.x_pos + b.width && // a's top left corner dosen't reach b's top right corner
		a.x + a.width > b.x_pos && // a's top right corner passes b's top left corner
		a.y < b.y_pos + b.height && // a's top left corner dosen't reach b's bottom left corner
		a.y + a.height > b.y_pos
	) // a's bottom left corner passes b's top left corner
}

function resetGame() {
	gameOver = false

	rockArray.length = 0
	bulletArray.length = 0

	ship.x_pos = board.width / 2 - tileSize
	rockVelocityX = 1

	createRocks()
}
