import "./style.css"

import { initNeptuneRoom } from "./rooms/neptune/neptune"
import { initUranusRoom } from "./rooms/uranus/uranus"
import { initSaturnRoom } from "./rooms/saturn/saturn"
import { initJupiterRoom } from "./rooms/jupiter/jupiter"
import { initMarsRoom } from "./rooms/mars/mars"
import { initEarthRoom } from "./rooms/earth/earth"
import { initVenusRoom } from "./rooms/venus/venus"
import { initMercuryRoom } from "./rooms/mercury/mercury"

type InitRoomFunction = (roomData: any) => void

const roomMap: Record<string, InitRoomFunction> = {
	Neptune: initNeptuneRoom,
	Uranus: initUranusRoom,
	Saturn: initSaturnRoom,
	Venus: initVenusRoom,
	Jupiter: initJupiterRoom,
	Mars: initMarsRoom,
	Earth: initEarthRoom,
	Mercury: initMercuryRoom,
}

const roomsUrl = `${import.meta.env.BASE_URL}rooms.json`
const roomsData = await fetch(roomsUrl).then((r) => r.json())

let currentRoomIndex = 0

const gameState = {
	totalScore: 0,
	artifacts: [],
}

function hideAllRooms() {
	const sections = document.querySelectorAll("main section")
	sections.forEach((section) => {
		;(section as HTMLElement).style.display = "none"
	})
}

function loadRoom(index: number) {
	hideAllRooms()

	const roomData = roomsData.rooms[index]
	const initFunction = roomMap[roomData.planet]

	if (!initFunction) {
		console.error("Saknar init-funktion för", roomData.planet)
		return
	}

	initFunction(roomData)
}

window.addEventListener("room-complete", (e: any) => {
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
