import "./style.css"

//import { initNeptuneRoom } from "./rooms/neptune/neptune"
import { initUranusRoom } from "./rooms/uranus/uranus"
import { initSaturn } from "./rooms/saturn/saturn"
import { showJupiterRoom } from "./rooms/jupiter/jupiter"
//import {  } from "./rooms/mars/mars"
//import { initEarthRoom } from "./rooms/earth/earth"
import { initVenus } from "./rooms/venus/venus"
import { initMercuryRoom } from "./rooms/mercury/mercury"

type InitRoomFunction = (roomData: any) => void //  ALLA RUM SKA HA DENNA!!!

const roomMap: Record<string, InitRoomFunction> = {
	// typ som hjärtat i det hela, när json säger att vi ska köra mercury, då vet main att dens ka köra initMercuryRoom
	//Neptune: initNeptuneRoom,
	Uranus: initUranusRoom,
	Saturn: initSaturn,
	Venus: initVenus,
	Jupiter: showJupiterRoom,
	//Mars: initMarsRoom,
	//Earth: initEarthRoom,
	Mercury: initMercuryRoom,
}

//const roomsUrl = `${import.meta.env.BASE_URL}rooms.json`
//const roomsData = await fetch(roomsUrl).then((r) => r.json())

import roomsData from "./rooms.json"

let currentRoomIndex = 0 // visa neptune, else if current room index = 1, visa uranus, etc

const gameState = {
	totalScore: 0,
	artifacts: [],
}

/*function hideAllRooms() { // ersätt med css för att gömma alla rum, så slipper vi göra det i js varje gång
	const sections = document.querySelectorAll("main section")
	sections.forEach((section) => {
		;(section as HTMLElement).style.display = "none"
	})
}*/

function loadRoom(index: number) {
	//	hideAllRooms()

	const roomData = roomsData.rooms[index]
	const initFunction = roomMap[roomData.planet]

	if (!initFunction) {
		console.error("Saknar init-funktion för", roomData.planet)
		return
	}

	initFunction(roomData)
}

window.addEventListener("room-complete", (e: any) => {
	//behåll
	const result = e.detail

	gameState.totalScore += result.score

	if (result.artifactCollected) {
		gameState.artifacts.push(result.id)
	}

	currentRoomIndex++

	if (currentRoomIndex < roomsData.rooms.length) {
		loadRoom(currentRoomIndex)
	} else {
		console.log("Spelet är klart!")
	}
})

loadRoom(currentRoomIndex)
