import "modern-normalize/modern-normalize.css"
import "./style.css"

import { Timer, TimerDisplay } from "./shared/timer"

// import { initNeptuneRoom } from "./rooms/neptune/neptune"
import { initUranusRoom } from "./rooms/uranus/uranus"
import { initSaturnRoom } from "./rooms/saturn/saturn"
import { initJupiterRoom } from "./rooms/jupiter/jupiter"
import { initMarsRoom } from "./rooms/mars/mars"
import { initEarthRoom } from "./rooms/earth/earth"
import { initVenusRoom } from "./rooms/venus/venus"
import { initMercuryRoom } from "./rooms/mercury/mercury"

import roomsData from "./rooms.json"

document.body.style.visibility = "visible"

const overlay = document.getElementById("login-overlay") as HTMLElement
const form = document.getElementById("login-form") as HTMLFormElement
const nameInput = document.getElementById("player-name") as HTMLInputElement
const nameError = document.getElementById("name-error") as HTMLElement

const timer = new Timer()
const timerElement = document.getElementById("game-timer") as HTMLElement
const timerDisplay = new TimerDisplay(timer, timerElement)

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

	timer.start()
	timerDisplay.start()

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
	Mars: initMarsRoom,
	Jorden: initEarthRoom,
	Merkurius: initMercuryRoom,
}

const uranusContainer = document.getElementById("uranus-room")
const saturnContainer = document.getElementById("saturn-room")
const jupiterContainer = document.getElementById("jupiter-room")
const marsContainer = document.getElementById("mars-room")
const earthContainer = document.getElementById("earth-room")
const venusContainer = document.getElementById("venus-room")
const mercuryContainer = document.getElementById("mercury-room")

function initAll() {
	uranusContainer?.classList.add("hidden")
	saturnContainer?.classList.add("hidden")
	jupiterContainer?.classList.add("hidden")
	marsContainer?.classList.add("hidden")
	earthContainer?.classList.add("hidden")
	venusContainer?.classList.add("hidden")
	mercuryContainer?.classList.add("hidden")

	showUranusRoom()

	window.addEventListener("URANUS_ROOM_COMPLETED", showSaturnRoom)
	window.addEventListener("SATURN_ROOM_COMPLETED", showJupiterRoom)
	window.addEventListener("JUPITER_ROOM_COMPLETED", showMarsRoom)
	window.addEventListener("MARS_ROOM_COMPLETED", showEarthRoom)
	window.addEventListener("EARTH_ROOM_COMPLETED", showVenusRoom)
	window.addEventListener("VENUS_ROOM_COMPLETED", showMercuryRoom)
	window.addEventListener("MERCURY_ROOM_COMPLETED", () => {
		// Optionally show a completion message or perform any final actions
		console.log("All rooms completed!")
	})
}

function showUranusRoom() {
	uranusContainer?.classList.remove("hidden")
	initUranusRoom()
}

function showSaturnRoom() {
	saturnContainer?.classList.remove("hidden")
	initSaturnRoom()
}

function showJupiterRoom() {
	jupiterContainer?.classList.remove("hidden")
	initJupiterRoom()
}

function showMarsRoom() {
	marsContainer?.classList.remove("hidden")
	initMarsRoom(roomsData.rooms.find((r) => r.planet === "Mars")!)
}

function showEarthRoom() {
	earthContainer?.classList.remove("hidden")
	initEarthRoom()
}

function showVenusRoom() {
	venusContainer?.classList.remove("hidden")
	initVenusRoom()
}

function showMercuryRoom() {
	mercuryContainer?.classList.remove("hidden")
	initMercuryRoom(roomsData.rooms.find((r) => r.planet === "Merkurius")!)
}

initAll()

// const progressBarFill = document.getElementById("progress-bar-fill") as HTMLElement
// const progressBarText = document.getElementById("progress-bar-text") as HTMLElement

//#region DEBUG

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
;[
	"URANUS_ROOM_COMPLETED",
	"SATURN_ROOM_COMPLETED",
	"JUPITER_ROOM_COMPLETED",
	"MARS_ROOM_COMPLETED",
	"EARTH_ROOM_COMPLETED",
	"VENUS_ROOM_COMPLETED",
	"MERCURY_ROOM_COMPLETED",
].forEach((eventName) => {
	const button = document.createElement("button")
	button.textContent = `Trigger ${eventName}`
	button.addEventListener("click", () => {
		window.dispatchEvent(new Event(eventName))
	})
	debugBar.appendChild(button)
})

//#endregion
