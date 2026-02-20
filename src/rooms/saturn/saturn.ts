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

export function initSaturn() {
	const canvas = document.getElementById("board") as HTMLCanvasElement | null

	if (!canvas) {
		console.error("Canvas element not found")
		return
	}

	const ctx = canvas.getContext("2d") as CanvasRenderingContext2D | null

	if (ctx) {
		ctx.fillStyle = canvas.style.backgroundColor
		ctx.fillRect(0, 0, canvas.width, canvas.height)

		shipImg = new Image()

		shipImg.onload = () => {
			console.log("Image loaded successfully")
			ctx.drawImage(shipImg, ship.x_pos, ship.y_pos, ship.width, ship.height)
		}

		shipImg.onerror = (err) => {
			console.error("Image failed to load", err)
			console.log("Tried loading:", shipImg.src)
		}

		shipImg.src = shipUrl
	}
}
