import "./saturn.css"
import shipUrl from "./ship.svg"
import rockurl from "./rocks.svg"

//board
const tileSize = 32
const rows = 16
const columns = 16

const board = document.getElementById("board") as HTMLCanvasElement
const context = board.getContext("2d") as CanvasRenderingContext2D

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

	requestAnimationFrame(update)
	document.addEventListener("keydown", moveShip)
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
