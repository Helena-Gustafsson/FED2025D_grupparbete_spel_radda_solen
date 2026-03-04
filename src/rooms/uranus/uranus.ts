// ========================= //
//           IMPORT          //
// ========================= //

import "./uranus.css"
import { planetCards } from "./planetcards"
import memoryBackSvg from "./svg/memory-back.svg"

import { Timer, TimerDisplay } from "../../shared/timer"
import { calculatePoints } from "../../shared/points"

import { globalTimer, globalTimerDisplay } from "../../global_timer"
import { saveScore } from "../../shared/storage"

// ======================================================== //
// INITIERA URANUS-RUMMET (FÖRBEREDELSER, TIMER OCH EXPORT) //
// ======================================================== //

let timer: Timer
let timerDisplay: TimerDisplay

const container = document.getElementById("uranus-room") as HTMLElement

export function initUranusRoom() {
	timer = new Timer() // Skapar en ny timer

	const gameBoard = document.getElementById("game-board") // Hämtar "game-board" där korten ska läggas
	if (gameBoard === null) {
		return
	}

	const uranusStartButton = document.getElementById(
		"uranusStartButton",
	) as HTMLButtonElement
	const nextRoomButton = document.getElementById(
		"nextRoomButton",
	) as HTMLButtonElement

	// ========================= //
	//         ROOM TIMER        //
	// ========================= //

	let timerInterval: number | null = null // (null = ingen timer igång)
	let totalSeconds = 0 // räknar totala sekunder sedan spelet startade

	// Funktion som uppdaterar timern varje sekund
	// function updateTimer() {
	// 	totalSeconds++ // öka tiden med 1 sekund

	// 	const minutes = Math.floor(totalSeconds / 60) // räkna ut minuter
	// 	const seconds = totalSeconds % 60 // räkna ut sekunder (0–59)

	// 	// Uppdatera texten i timern
	// 	uranusTimer.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`
	// }

	function handleStartButtonClick() {
		if (timerInterval !== null) return
		// timerInterval = setInterval(updateTimer, ONE_SECOND)
		uranusStartButton.classList.add("hidden")
	}

	function handleStartButtonKeydown(event: KeyboardEvent) {
		if (event.key !== "Enter") return
		if (timerInterval !== null) return
		// timerInterval = setInterval(updateTimer, ONE_SECOND)
		uranusStartButton.classList.add("hidden")
	}

	uranusStartButton.addEventListener("click", handleStartButtonClick)
	uranusStartButton.addEventListener("keydown", handleStartButtonKeydown)

	// ========================= //
	//        CREATE CARDS       //
	// ========================= //

	// Objekt för baksidans bild och alt-text
	const memoryBack = {
		svg: memoryBackSvg, // Sökväg till baksidans SVG
		alt: "Memorykort, baksida som visar en abstrakt illustration av rymden med två planeter och stjärnor", // Alt-text för baksidan
	}

	// Skapar en ny array där concat lägger ihop planetCards med sig själv så det blir 16 kort (2 av varje planet)
	const duplicatedCards = planetCards.concat(planetCards)

	// Funktion som returnerar ett slumpat tal mellan -0.5 och 0.5 som används för att sortera arrayen i slumpad ordning
	function randomSortCards() {
		return Math.random() - 0.5 // Ger negativt eller positivt tal
	}

	// Blandar ordningen
	duplicatedCards.sort(randomSortCards) // Sort använder randomSortCards för att slumpa ordningen på korten

	// ===================================================== //
	//                MEMORY GAME – CORE LOGIC               //
	// ===================================================== //

	// 1 sekund i millisekunder (används för fördröjning innan kort vänds tillbaka)
	const ONE_SECOND = 1000

	// Lagrar de kort som är vända just nu (max två åt gången)
	let flippedCards: HTMLDivElement[] = []

	// Låser spelet så att man inte kan vända fler kort under jämförelsen
	let lockCards = false

	// Hanterar när ett kort vänds
	function handleCardFlip(card: HTMLDivElement) {
		if (lockCards) return // spelet är låst → gör inget
		if (flippedCards.includes(card)) return // kortet är redan vänt → gör inget

		card.classList.add("flipped") // vänd kortet visuellt
		flippedCards.push(card) // lägg till kortet i arrayen

		if (flippedCards.length === 2) {
			lockCards = true //LÅS DIREKT när två kort är vända
			checkMatch() // två kort vända → jämför dem
		}

		// TA BORT endast i testningssyfte för snabb completion
		//completedRoom()
	}

	// Jämför de två vända korten
	function checkMatch() {
		const [card1, card2] = flippedCards // hämtar de två vända korten (index 0 och 1)

		const isMatch = card1.dataset.planet === card2.dataset.planet // true om båda korten tillhör samma planet

		if (isMatch) {
			card1.classList.add("matched") // låser kort 1 så det inte kan vändas igen
			card2.classList.add("matched") // låser kort 2 så det inte kan vändas igen
			resetFlippedCards() // match → behåll korten uppvända
		} else {
			setTimeout(noMatch, ONE_SECOND, card1, card2) // ingen match → vänd tillbaka efter 1 sekund
		}
	}

	// Körs när korten inte matchar
	function noMatch(card1: HTMLDivElement, card2: HTMLDivElement) {
		card1.classList.remove("flipped") // vänd tillbaka kort 1
		card2.classList.remove("flipped") // vänd tillbaka kort 2
		resetFlippedCards() // töm arrayen och lås upp spelet
	}

	// Tömmer arrayen och låser upp spelet
	function resetFlippedCards() {
		flippedCards = [] // redo för nästa två kort
		lockCards = false // spelet öppet igen

		// Kontrollera om alla kort är matchade
		if (
			document.querySelectorAll(".card.matched").length ===
			duplicatedCards.length
		) {
			completedRoom() // spelet är avklarat → skicka eventet
		}
	}

	// =================================== //
	//   CREATE CARD LOOP AND ELEMENTS  //
	// =================================== //

	for (let i = 0; i < duplicatedCards.length; i++) {
		// Loopar 16 gånger - hela längden av arrayen duplicatedCards

		const planet = duplicatedCards[i] // Hämtar planet-objektet för detta kort genom indexet i arrayen

		const card = document.createElement("div") // Skapar kortets ytter-container för korten som ska innehålla både framsidan och baksidan
		card.classList.add("card") // Lägger till klassen "card"
		card.tabIndex = 0 // gör kortet tabb-bart

		card.dataset.planet = planet.name // sparar planetens namn på kortet för att kunna jämföra två kort i memory-logiken

		const cardRotate = document.createElement("div") // Skapar containern som ska rotera vid flip
		cardRotate.classList.add("card-rotate") // Lägger till klassen "card-rotate"

		const cardFront = document.createElement("div") // Skapar en container för framsidan av kortet
		cardFront.classList.add("card-front") // Lägger till klassen "card-front"

		const cardBack = document.createElement("div") // Skapar en container för baksidan av kortet
		cardBack.classList.add("card-back") // Lägger till klassen "card-back"

		// ====================================== //
		//   ADD FUNCTIONALITY FLIP, CLICK & KEY  //
		// ====================================== //

		let flippedCard = false // Variabel för att hålla koll på om kortet är vänt upp eller ner
		// false = baksidan syns (grundläge)

		function flipCard() {
			// Funktion som vänder kortet
			if (lockCards) return // stoppa visuell flip när spelet är låst

			if (flippedCards.includes(card)) return //stoppar första kortet från att kunnd vändas igen

			if (flippedCard === false) {
				flippedCard = true // Om kortet är ovänt → gör det vänt
			} else {
				flippedCard = false // Om kortet är vänt → gör det ovänt
			}

			card.classList.toggle("flipped")
			// Lägger till eller tar bort klassen "flipped" på kortet, används av CSS för att rotera kortet
		}

		function handleCardClick() {
			flipCard()
			handleCardFlip(card)
		}

		function handleCardKeyFlip(event: KeyboardEvent) {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault()
				flipCard()
				handleCardFlip(card)
			}
		}

		function handleCardKeyNavigation(event: KeyboardEvent) {
			const cardsArray: HTMLDivElement[] = Array.from(
				document.querySelectorAll(".card"),
			)
			const index = cardsArray.indexOf(card)

			if (event.key === "ArrowRight") cardsArray[index + 1]?.focus()
			if (event.key === "ArrowLeft") cardsArray[index - 1]?.focus()
			if (event.key === "ArrowUp") cardsArray[index - 4]?.focus()
			if (event.key === "ArrowDown") cardsArray[index + 4]?.focus()
		}

		card.addEventListener("click", handleCardClick)
		card.addEventListener("keydown", handleCardKeyFlip)
		card.addEventListener("keydown", handleCardKeyNavigation)

		// ================================//
		//    ADD SVG IMAGES - (CARDS)     //
		// =============================== //

		const frontImg = document.createElement("img") // Skapar img-element för framsidan
		frontImg.src = planet.svg // Sätter SVG-bilden från importen
		frontImg.alt = planet.alt // Sätter alt-texten från objektet
		cardFront.appendChild(frontImg) // Lägger bilden i framsidan

		const backImg = document.createElement("img") // Skapar img-element för baksidan
		backImg.src = memoryBack.svg // Sätter baksidans SVG-bild
		backImg.alt = memoryBack.alt // Sätter alt-texten för baksidan
		cardBack.appendChild(backImg) // Lägger bilden i baksidan

		cardRotate.appendChild(cardFront) // Lägger framsidan i rotate-containern
		cardRotate.appendChild(cardBack) // Lägger baksidan i rotate-containern
		card.appendChild(cardRotate) // Lägger rotate-containern i kortet
		gameBoard.appendChild(card) // Lägger kortet i game-board (griden)
	}

	// ========================= //
	//     ROOM COMPLETE EVENT   //
	// ========================= //

	function completedRoom() {
		// Stoppa timern när spelet är klart
		if (timerInterval !== null) {
			clearInterval(timerInterval)
		}

		function handleNextRoomKey(event: KeyboardEvent) {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault()
				markUranusRoomCompleted()
			}
		}
		nextRoomButton.classList.remove("hidden")
		nextRoomButton.focus()
		nextRoomButton.addEventListener("click", markUranusRoomCompleted)
		nextRoomButton.addEventListener("keydown", handleNextRoomKey)

		// Skickar event när spelet är avklarat
		console.log("Uranus room completed in", totalSeconds, "seconds")

		// window.dispatchEvent(new Event("URANUS_ROOM_COMPLETED"))

		handleWin() // Visa vinst-lagret med tid och "nästa rum"-knappen
	}

	initDom() // Kör funktionen som lägger till event listeners på startknappen och nästa-rum-knappen
}

function startNewGame() {
	container?.querySelector(".uranus-start-layer")?.classList.add("hidden")
	timer.reset()
	timer.start()
	timerDisplay.start()

	globalTimer.start()
	globalTimerDisplay.start()
}

function initDom() {
	timerDisplay = new TimerDisplay(
		timer,
		container.querySelector(".uranus-timer-display") as HTMLSpanElement,
	)

	// Lägg till event listeners
	container
		.querySelector(".uranus-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".uranus-next-planet")
		?.addEventListener("click", markUranusRoomCompleted)
}

function handleWin() {
	timer.stop()
	timerDisplay.stop()

	globalTimer.stop()
	globalTimerDisplay.stop()

	const winLayer = container?.querySelector(".uranus-win-layer")
	const finalTime = container?.querySelector(".uranus-final-time")
	const finalPoints = container?.querySelector(".uranus-final-score")

	const score = calculatePoints(timer.getTime())

	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)
	if (finalPoints) finalPoints.textContent = score.toString()

	saveScore(score)

	winLayer?.classList.remove("hidden")
}

function markUranusRoomCompleted() {
	dispatchEvent(new Event("URANUS_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
