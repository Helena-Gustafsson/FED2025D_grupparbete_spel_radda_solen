// ========================= //
//          IMPORT           //
// ========================= //

import "./uranus.css"
import { planetCards } from "./planetcards"
import memoryBackSvg from "./svg/memory-back.svg"
export function initUranusRoom() {
	// export för att starta rummet från main.ts

	// ========================= //
	// GET HTML DIV FOR GAME //
	// ========================= //

	const gameBoard = document.getElementById("game-board") // Hämtar elementet med id "game-board" där korten ska läggas
	if (gameBoard === null) {
		return
	} // Om elementet inte hittas, avbryt funktionen för att undvika fel

	// ========================= //
	//   TIMER + CONTROL BUTTONS //
	// ========================= //

	// Skapar en container för timer och knappar
	const controlsContainer = document.createElement("div")
	controlsContainer.classList.add("uranus-controls")

	// Timer-element som visar minuter och sekunder (startvärde 0:00)
	const uranusTimer = document.createElement("span")
	uranusTimer.id = "uranusTimer"
	uranusTimer.textContent = " Tid: 0:00"

	// Start-knapp som sätter igång spelet och timern
	const uranusStartButton = document.createElement("button")
	uranusStartButton.id = "uranusStartButton"
	uranusStartButton.textContent = "Starta spel"

	// Knapp som visas när spelet är klart (gömd från början)
	const nextRoomButton = document.createElement("button")
	nextRoomButton.id = "nextRoomButton"
	nextRoomButton.textContent = "Gå vidare till nästa spel"
	nextRoomButton.style.display = "none" // visas först när completedRoom() körs

	// Lägger in timer och knappar i containern
	controlsContainer.appendChild(uranusTimer)
	controlsContainer.appendChild(uranusStartButton)
	controlsContainer.appendChild(nextRoomButton)

	// Placerar kontrollraden ovanför spelplanen
	gameBoard.before(controlsContainer)

	// ========================= //
	//          TIMER LOGIC      //
	// ========================= //

	// Variabler för att hålla koll på tiden
	let timerInterval: number | null = null // id för setInterval (null = ingen timer igång)
	let totalSeconds = 0 // räknar totala sekunder sedan spelet startade

	// Funktion som uppdaterar timern varje sekund
	function updateTimer() {
		totalSeconds++ // öka tiden med 1 sekund

		const minutes = Math.floor(totalSeconds / 60) // räkna ut minuter
		const seconds = totalSeconds % 60 // räkna ut sekunder (0–59)

		// Uppdatera texten i timern, t.ex. 1:07
		uranusTimer.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`
	}

	// ========================= //
	//        START TIMER        //
	// ========================= //

	// Start-knappen startar timern
	uranusStartButton.addEventListener("click", () => {
		// Starta bara timern om den inte redan är igång
		if (timerInterval !== null) return

		// Starta timern (kör updateTimer varje sekund)
		timerInterval = setInterval(updateTimer, ONE_SECOND)

		// Göm startknappen när spelet har börjat
		uranusStartButton.style.display = "none"
	})

	// Starta spelet även med Enter-tangenten
	uranusStartButton.addEventListener("keydown", (event) => {
		// Kontrollera att det är Enter som trycks
		const enterPressed = event.key === "Enter"
		if (!enterPressed) return

		// Kontrollera att timern inte redan är igång
		const timerIsRunning = timerInterval !== null
		if (timerIsRunning) return

		// Starta timern
		timerInterval = setInterval(updateTimer, ONE_SECOND)

		// Göm startknappen när spelet har börjat
		uranusStartButton.style.display = "none"
	})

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

	// =============================== //
	// CREATE ALL 16 CARDS WITH LOOP   //
	//  ============================== //

	for (let i = 0; i < duplicatedCards.length; i++) {
		// Loopar 16 gånger - hela längden av arrayen duplicatedCards

		const planet = duplicatedCards[i] // Hämtar planet-objektet för detta kort genom indexet i arrayen

		// ========================= //
		//       CREATE ELEMENTS     //
		// ========================= //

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

		// ========================= //
		//   ADD FLIP FUNCTIONALITY  //
		// ========================= //

		let flippedCard = false // Variabel för att hålla koll på om kortet är vänt upp eller ner
		// false = baksidan syns (grundläge)

		function flipCard() {
			// Funktion som vänder kortet
			if (lockCards) return // stoppa visuell flip när spelet är låst

			if (flippedCard === false) {
				flippedCard = true // Om kortet är ovänt → gör det vänt
			} else {
				flippedCard = false // Om kortet är vänt → gör det ovänt
			}

			card.classList.toggle("flipped")
			// Lägger till eller tar bort klassen "flipped" på kortet, nvänds av CSS för att rotera kortet
		}
		// ========================= //
		//      ADD CLICK EVENTS     //
		// ========================= //

		card.addEventListener("click", function () {
			flipCard() // vänder kortet visuellt
			handleCardFlip(card) // skickar kortet till memory-logiken
		})

		// ============================= //
		//   ADD KEYBOARD FUNCTIONALITY  //
		// ============================= //

		// Tangentbord: Enter och Space vänder kortet
		card.addEventListener("keydown", function (event) {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault() // hindrar scroll
				flipCard() // visuellt flip
				handleCardFlip(card) // logik för memory-spelet
			}
		})

		// Tangentbord: piltangenter flyttar fokus mellan korten
		card.addEventListener("keydown", function (event) {
			// lyssnar på piltangenter

			const cardsArray: HTMLDivElement[] = Array.from(
				document.querySelectorAll(".card"),
			) // hämtar alla kort i ordning som HTML DivElement och gör det till en array för att kunna använda indexOf
			const index = cardsArray.indexOf(card) // tar reda på vilket kort vi står på

			if (event.key === "ArrowRight") {
				// högerpil
				cardsArray[index + 1]?.focus() // flytta fokus till nästa kort om det finns
			}

			if (event.key === "ArrowLeft") {
				// vänsterpil
				cardsArray[index - 1]?.focus() // flytta fokus till föregående kort om det finns
			}

			if (event.key === "ArrowUp") {
				// uppåtpil
				cardsArray[index - 4]?.focus() // flytta fokus till kortet ovanför (4 kolumner)
			}

			if (event.key === "ArrowDown") {
				// nedåtpil
				cardsArray[index + 4]?.focus() // flytta fokus till kortet under (4 kolumner)
			}
		})

		// ============================= //
		//         ADD SVG IMAGES        //
		// ============================= //

		const frontImg = document.createElement("img") // Skapar img-element för framsidan
		frontImg.src = planet.svg // Sätter SVG-bilden från importen
		frontImg.alt = planet.alt // Sätter alt-texten från objektet
		cardFront.appendChild(frontImg) // Lägger bilden i framsidan

		const backImg = document.createElement("img") // Skapar img-element för baksidan
		backImg.src = memoryBack.svg // Sätter baksidans SVG-bild
		backImg.alt = memoryBack.alt // Sätter alt-texten för baksidan
		cardBack.appendChild(backImg) // Lägger bilden i baksidan

		// ============================= //
		// BUILD STRUCTURE _ APPENDCHILD //
		// ============================= //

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

		// Visa knappen för att gå vidare
		nextRoomButton.style.display = "inline-block"

		// Skickar event när spelet är avklarat
		window.dispatchEvent(
			new CustomEvent("room-complete", {
				detail: {
					id: "1", // unikt id för rummet
					//score: xxx, // vad ska score vara??
					//artifactCollected: true, // spelet klart → artefakt hämtad
				},
			}),
		)
	}
}
