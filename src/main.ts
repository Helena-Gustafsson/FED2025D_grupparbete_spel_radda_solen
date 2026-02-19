import "./style.css"

// MARS, RUM 4
import { initMarsRoom } from "./rooms/mars/mars"

// Ladda rooms.json (fetch från /src så vi får JSON, inte index.html)
const roomsData = await fetch("/src/rooms.json").then((r) => r.json())

// Starta Mars
const marsData = roomsData.rooms[0] // Index 0 = Mars
initMarsRoom(marsData)

// Lyssna på Mars events
window.addEventListener("save-room-result", (e: any) => {
	const result = e.detail
	// Spara till gameState här
	console.log("Mars resultat:", result)
})

window.addEventListener("mars-complete", () => {
	// Ladda nästa rum här
	console.log("Mars klart, gå vidare!")
})
