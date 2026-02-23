import "./saturn.css"
import shipUrl from "./ship.svg"
import rockurl from "./rock.svg"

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
const rockWidth = tileSize * 2
const rockHeight = tileSize
const rockX = tileSize
const rockY = tileSize
let rockImg: HTMLImageElement

const rockRows = 2
const rockColumns = 3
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

export function initSaturn() {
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
}

function update() {
	requestAnimationFrame(update)

	context.clearRect(0, 0, board.width, board.height) // Rensar skeppet på sidorna

	context.fillStyle = "black"
	context.fillRect(0, 0, board.width, board.height) // Målar upp bakgrunden igen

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
		}
	}
	// bullets
	for (let i = 0; i < bulletArray.length; i++) {
		let bullet = bulletArray[i]
		bullet.y += bulletVelocityY
		context.fillStyle = "white"
		context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height)
	}
}

function moveShip(e: KeyboardEvent) {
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
	if (e.code == "Space") {
		//dhoot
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
