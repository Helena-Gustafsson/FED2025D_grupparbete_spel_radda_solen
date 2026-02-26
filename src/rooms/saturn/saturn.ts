import "./saturn.css"
import shipUrl from "./ship.svg"
import rockurl from "./rock.svg"
import backgroundUrl from "./space.jpg"

const backgroundImg = new Image()
backgroundImg.src = backgroundUrl

//board
const TILE_SIZE = 32
const ROWS = 16
const COLUMNS = 16

const board = document.getElementById("board") as HTMLCanvasElement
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
	width: TILE_SIZE * 2,
	height: TILE_SIZE,
	x_pos: board.width / 2 - TILE_SIZE,
	y_pos: board.height - TILE_SIZE * 2,
}

let shipImg: HTMLImageElement
const shipVelocityX = TILE_SIZE // Ship moving speed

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
let rockVelocityX = 1

// bullets
interface IBullet {
	x: number
	y: number
	width: number
	height: number
	used: boolean
}

const bulletArray: IBullet[] = []
const bulletVelocityY = -10 // Hastighet på kulorna

let gameOver = false

export function initSaturnRoom() {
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
		// drawGameOver()
		return
	}

	if (!context) return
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
		const rock = rockArray[i]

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
		const bullet = bulletArray[i]
		bullet.y += bulletVelocityY
		context.fillStyle = "yellow"
		context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height)

		//bullet collision med stenarna
		for (let j = 0; j < rockArray.length; j++) {
			const rock = rockArray[j]
			if (!bullet.used && rock.alive && detectCollision(bullet, rock)) {
				bullet.used = true
				rock.alive = false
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

	// window.dispatchEvent(
	// 	new CustomEvent("room-complete", {
	// 		detail: { id: roomData.id, score: finalScore, artifactCollected: true },
	// 	}),
	// )
}

function moveShip(e: KeyboardEvent) {
	if (gameOver) {
		return
	}

	if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
		e.preventDefault() // Hindrar sidan från att scrolla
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
	if (gameOver) {
		return
	}

	if (e.code === "Space") {
		e.preventDefault() // Hindrar space från att scrolla sidan
		//dhoot (får se om jag ändrar tillbaka till att skjua med space ist för pilupp)
		const bullet = {
			x: ship.x_pos + (ship.width * 15) / 32,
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
		bullet.y + bullet.height > rock.y_pos
	) // a's bottom left corner passes b's top left corner
}

function resetGame() {
	gameOver = false

	rockArray.length = 0
	bulletArray.length = 0

	ship.x_pos = board.width / 2 - TILE_SIZE
	rockVelocityX = 1

	createRocks()
}
