// @ts-nocheck
import "./mars.css"
export function initMarsRoom(roomData: RoomData): void

const section = document.getElementById("mars-room")
section!.style.display = "block"

startGame()
function startGame() {
	// här kommer spellogiken
	function endGame(score: number) {
		window.dispatchEvent(
			new CustomEvent("room-complete", {
				detail: {
					id: roomData.id,
					score,
					artifactCollected: true, // eller false beroende på om spelaren samlade artefakten
				},
			}),
		)
	}
}
const playBoard = document.querySelector(".play-board") as HTMLElement
const scoreElement = document.querySelector(".score") as HTMLElement
const hightScoreElement = document.querySelector(".high-score") as HTMLElement
const controls = document.querySelectorAll(".controls i")

let gameOver = false
let foodX, foodY
let snakeX = 5,
	snakeY = 5
let velocityX = 0,
	velocityY = 0
let snakeBody = []
let setIntervalId
let score = 0

// hämta Highscore från LS
let highScore = localStorage.getItem("high-score") || 0
hightScoreElement.innerText = `High Score: ${highScore}`

const updateFoodPosition = () => {
	// randomiserar positionen på maten
	foodX = Math.floor(Math.random() * 30) + 1
	foodY = Math.floor(Math.random() * 30) + 1
}

const handleGameOver = () => {
	//rensar timer och laddar om sidan när spelet är över
	clearInterval(setIntervalId)
	alert("ATTANS! Försök igen.")
	location.reload()
}

const changeDirection = (e) => {
	// ändrar hastigheten(velocity) baserat på vilken knapp som trycks
	if (e.key === "ArrowUp" && velocityY != 1) {
		velocityX = 0
		velocityY = -1
	} else if (e.key === "ArrowRight" && velocityX != -1) {
		velocityX = 1
		velocityY = 0
	} else if (e.key === "ArrowDown" && velocityY != -1) {
		velocityX = 0
		velocityY = 1
	} else if (e.key === "ArrowLeft" && velocityX != 1) {
		velocityX = -1
		velocityY = 0
	}
}

// ropar på changeDirection när en knapp trycks på
controls.forEach((button) =>
	button.addEventListener("click", () =>
		changeDirection({ key: button.dataset.key }),
	),
)

const initGame = () => {
	if (gameOver) return handleGameOver()
	let html = `<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`

	//check om ormen har ätit maten
	if (snakeX === foodX && snakeY === foodY) {
		updateFoodPosition()
		snakeBody.push([foodX, foodY]) // lägger till maten som förlängning på ormen
		score++
		highScore = score >= highScore ? score : highScore // uppdaterar highscore
		localStorage.setItem("high-score", highScore)
		scoreElement.innerText = `Score: ${score}`
		hightScoreElement.innerText = `High Score: ${highScore}`
	}

	// uppdaterar ormens huvudposition baserat på nuvarande hastighet
	snakeX += velocityX
	snakeY += velocityY

	// skjut fram värdena på elementen i ormkroppen med ett steg
	for (let i = snakeBody.length - 1; i > 0; i--) {
		snakeBody[i] = snakeBody[i - 1]
	}
	snakeBody[0] = [snakeX, snakeY] // uppdaterar första elementet i ormkroppen till att vara huvudets nya position

	// kollar om ormen har krockat med väggarna eller sig själv
	if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
		return (gameOver = true)
	}

	for (let i = 0; i < snakeBody.length; i++) {
		// lägger till varje del av ormen i html
		html += `<div class="head" style="grid-area: ${snakeBody[i][1]} / ${snakeBody[i][0]}"></div>`
		// kollar om ormen har krockat med sig själv
		if (
			i !== 0 &&
			snakeBody[0][0] === snakeBody[i][0] &&
			snakeBody[0][1] === snakeBody[i][1]
		) {
			gameOver = true
		}
	}

	playBoard.innerHTML = html // uppdaterar spelplanen med ny mat och ormposition
}
updateFoodPosition() // sätter första positionen på maten
setIntervalId = setInterval(initGame, 140) // startar spelet och uppdaterar det var 100ms
window.addEventListener("keyUp", changeDirection) // lyssnar efter knapptryckningar för att ändra riktning
