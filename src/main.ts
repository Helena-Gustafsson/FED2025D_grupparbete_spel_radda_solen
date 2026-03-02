import "modern-normalize/modern-normalize.css"
import "./style.css"

//import { initNeptuneRoom } from "./rooms/neptune/neptune"
import { initUranusRoom } from "./rooms/uranus/uranus"
import { initSaturnRoom } from "./rooms/saturn/saturn"
import { initJupiterRoom } from "./rooms/jupiter/jupiter"
// import { initMarsRoom } from "./rooms/mars/mars"
import { initEarthRoom } from "./rooms/earth/earth"
import { initVenusRoom } from "./rooms/venus/venus"
// import { initMercuryRoom } from "./rooms/mercury/mercury"

document.body.style.visibility = "visible"

const overlay = document.getElementById("login-overlay") as HTMLElement
const form = document.getElementById("login-form") as HTMLFormElement
const nameInput = document.getElementById("player-name") as HTMLInputElement
const nameError = document.getElementById("name-error") as HTMLElement

nameInput.focus()

form.addEventListener("submit", (e) => {
	e.preventDefault()
	const name = nameInput.value.trim()

	if (!name) {
		nameInput.classList.add("error")
		nameError.textContent = "⚠ Du måste ange ett namn."
		nameInput.addEventListener(
			"input",
			() => {
				nameInput.classList.remove("error")
				nameError.textContent = ""
			},
			{ once: true },
		)
		return
	}

	localStorage.setItem("playerName", name)
	overlay.classList.add("hidden")
})

type InitRoomFunction = (roomData: any) => void //  ALLA RUM SKA HA DENNA!!!

const roomMap: Record<string, InitRoomFunction> = {
	// typ som hjärtat i det hela, när json säger att vi ska köra mercury, då vet main att dens ka köra initMercuryRoom
	//Neptune: initNeptuneRoom,
	Uranus: initUranusRoom,
	Saturnus: initSaturnRoom,
	Venus: initVenusRoom,
	Jupiter: initJupiterRoom,
	// Mars: initMarsRoom,
	Jorden: initEarthRoom,
	//Merkurius: initMercuryRoom,
}

//const roomsUrl = `${import.meta.env.BASE_URL}rooms.json`
//const roomsData = await fetch(roomsUrl).then((r) => r.json())

import roomsData from "./rooms.json"

let currentRoomIndex = 1 // visa neptune, else if current room index = 1, visa uranus, etc

const gameState = { totalScore: 0, artifacts: [] }
/*function hideAllRooms() { // ersätt med css för att gömma alla rum, så slipper vi göra det i js varje gång
	const sections = document.querySelectorAll("main section")
	sections.forEach((section) => {
		;(section as HTMLElement).style.display = "none"
	})
}*/

//function initAllRooms() {
//	console.log(roomsData)

/*roomsData.rooms.forEach((room: any) => {
		const initFunction = roomMap[room.planet]
		if (!initFunction) {
			return
		}
		initFunction(room)
	})
}

initAllRooms()*/
initMarsRoom(roomsData.rooms.find((r) => r.planet === "Mars"))

// function loadRoom(index: number) {
// 	//	hideAllRooms()

// 	const roomData = roomsData.rooms[index]
// 	const initFunction = roomMap[roomData.planet]

// 	if (!initFunction) {
// 		console.error("Saknar init-funktion för", roomData.planet)
// 		return
// 	}

// 	initFunction(roomData)
// }

// window.addEventListener("room-complete", (e: any) => {
// 	//behåll
// 	const result = e.detail

// 	gameState.totalScore += result.score

// 	if (result.artifactCollected) {
// 		gameState.artifacts.push(result.id)
// 	}

// 	currentRoomIndex++

// 	if (currentRoomIndex < roomsData.rooms.length) {
// 		loadRoom(currentRoomIndex)
// 	} else {
// 		console.log("Spelet är klart!")
// 	}
// })

// loadRoom(currentRoomIndex)

const debugBar = document.createElement("div")

debugBar.classList.add("debug-bar")

document.body.appendChild(debugBar)

const debugButtons: { label: string; onClick: () => void }[] = []

debugButtons.push({
	label: "Töm localStorage",
	onClick: () => {
		localStorage.clear()
		location.reload()
	},
})

document.querySelectorAll("main section").forEach((section) => {
	console.log(section.id)

	debugButtons.push({
		label: `Visa ${section.id}`,
		onClick: () => {
			document.querySelectorAll("main section").forEach((s) => {
				;(s as HTMLElement).classList.add("hidden")
			})
			;(section as HTMLElement).classList.remove("hidden")
		},
	})
})

debugButtons.forEach((btn) => {
	const button = document.createElement("button")
	button.textContent = btn.label
	button.addEventListener("click", btn.onClick)
	debugBar.appendChild(button)
})

const planets = [
	"Neptune",
	"Uranus",
	"Saturnus",
	"Venus",
	"Jupiter",
	"Mars",
	"Earth",
	"Merkurius",
]
