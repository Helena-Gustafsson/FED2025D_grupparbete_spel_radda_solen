// ========================= //
//          IMPORT           //
// ========================= //

import "./uranus.css"
import { planetCards } from "./planetcards"
import memoryBackSvg from "./svg/memory-back.svg"
export function initUranusRoom() {
	// export för att starta rummet från main.js

	// ========================= //
	// GET HTML DIV FOR GAME //
	// ========================= //

	const gameBoard = document.getElementById("game-board") // Hämtar elementet med id "game-board" där korten ska läggas
	if (gameBoard === null) {
		return
	} // Om elementet inte hittas, avbryt funktionen för att undvika fel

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

	// Loopar igenom alla 16 kort
	for (let i = 0; i < duplicatedCards.length; i++) {
		// Loopar 16 gånger - hela längden av arrayen duplicatedCards

		const planet = duplicatedCards[i] // Hämtar planet-objektet för detta kort genom indexet i arrayen

		// ========================= //
		//       CREATE ELEMENTS     //
		// ========================= //

		const card = document.createElement("div") // Skapar kortets ytter-container för korten som ska innehålla både framsidan och baksidan
		card.classList.add("card") // Lägger till klassen "card"
		card.tabIndex = 0 // gör kortet tabb-bart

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

			if (flippedCard === false) {
				flippedCard = true // Om kortet är ovänt → gör det vänt
			} else {
				flippedCard = false // Om kortet är vänt → gör det ovänt
			}

			card.classList.toggle("flipped")
			// Lägger till eller tar bort klassen "flipped" på kortet, nvänds av CSS för att rotera kortet
		}
		card.addEventListener("click", flipCard) // Eventlistener för att vända kortet med musklick

		// ============================= //
		//   ADD KEYBOARD FUNCTIONALITY  //
		// ============================= //

		// Tangentbord: Enter och Space vänder kortet
		card.addEventListener("keydown", function (event) {
			// lyssnar på tangenttryck när kortet har fokus

			if (event.key === "Enter" || event.key === " ") {
				// om användaren trycker Enter eller Space
				event.preventDefault() // hindrar att Space scrollar sidan
				flipCard() // vänder kortet med samma funktion som klick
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
}
