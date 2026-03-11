import "modern-normalize/modern-normalize.css"
import "./style.css"

import { initStartPageRoom, initLoginPage } from "./rooms/start_page/start_page"
import { initNeptuneRoom } from "./rooms/neptune/neptune"
import { initUranusRoom } from "./rooms/uranus/uranus"
import { initSaturnRoom } from "./rooms/saturn/saturn"
import { initJupiterRoom } from "./rooms/jupiter/jupiter"
import { initMarsRoom } from "./rooms/mars/mars"
import { initEarthRoom } from "./rooms/earth/earth"
import { initVenusRoom } from "./rooms/venus/venus"
import { initMercuryRoom } from "./rooms/mercury/mercury"
import { initSunRoom } from "./rooms/sun/sun"

import { getCurrentRoom, getElapsedTime } from "./shared/storage"
import { globalTimer, globalTimerDisplay } from "./global_timer"
import { highScore } from "./high-score"

const startPageContainer = document.getElementById("start-page")
const loginContainer = document.getElementById("login")
const neptuneContainer = document.getElementById("neptune-room")
const uranusContainer = document.getElementById("uranus-room")
const saturnContainer = document.getElementById("saturn-room")
const jupiterContainer = document.getElementById("jupiter-room")
const marsContainer = document.getElementById("mars-room")
const earthContainer = document.getElementById("earth-room")
const venusContainer = document.getElementById("venus-room")
const mercuryContainer = document.getElementById("mercury-room")
const sunContainer = document.getElementById("sun-room")

function initAll() {
	document.querySelectorAll("main > *").forEach((element) => {
		;(element as HTMLElement).classList.add("hidden")
	})

	const elapsedTime = getElapsedTime()

	if (elapsedTime) {
		globalTimer.load(elapsedTime)
		globalTimerDisplay.start()
	}

	const currentRoom = getCurrentRoom()

	if (currentRoom) {
		switch (currentRoom) {
			case "neptune":
				showNeptuneRoom()
				break
			case "uranus":
				showUranusRoom()
				break
			case "saturn":
				showSaturnRoom()
				break
			case "jupiter":
				showJupiterRoom()
				break
			case "mars":
				showMarsRoom()
				break
			case "earth":
				showEarthRoom()
				break
			case "venus":
				showVenusRoom()
				break
			case "mercury":
				showMercuryRoom()
				break
		}
	} else {
		showStartPage()
	}

	window.addEventListener("START_PAGE_COMPLETED", showLoginPage)
	window.addEventListener("LOGIN_PAGE_COMPLETED", showNeptuneRoom)
	window.addEventListener("NEPTUNE_ROOM_COMPLETED", showUranusRoom)
	window.addEventListener("URANUS_ROOM_COMPLETED", showSaturnRoom)
	window.addEventListener("SATURN_ROOM_COMPLETED", showJupiterRoom)
	window.addEventListener("JUPITER_ROOM_COMPLETED", showMarsRoom)
	window.addEventListener("MARS_ROOM_COMPLETED", showEarthRoom)
	window.addEventListener("EARTH_ROOM_COMPLETED", showVenusRoom)
	window.addEventListener("VENUS_ROOM_COMPLETED", showMercuryRoom)
	window.addEventListener("MERCURY_ROOM_COMPLETED", showSunRoom)
}

function showStartPage() {
	startPageContainer?.classList.remove("hidden")
	initStartPageRoom()
}

function showLoginPage() {
	loginContainer?.classList.remove("hidden")
	initLoginPage()
}

function showNeptuneRoom() {
	neptuneContainer?.classList.remove("hidden")
	initNeptuneRoom()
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
	initMarsRoom()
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
	initMercuryRoom()
}

function showSunRoom(ev: Event) {
	const customEvent = ev as CustomEvent<{ success: boolean }>
	sunContainer?.classList.remove("hidden")
	initSunRoom(customEvent.detail.success)
}

initAll()

// HACK

const headerLink = document.getElementById("reload-link")

headerLink?.addEventListener("click", () => {
	const hackCounter = localStorage.getItem("hackCounter") || "0"
	const counter = parseInt(hackCounter) + 1

	localStorage.setItem("hackCounter", counter.toString())

	if (counter >= 5) {
		localStorage.removeItem("hackCounter")
		highScore.clear()
		location.reload()
	}
})

//#region DEBUG
/*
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
*/
//#endregion
