import "./style.css"

// MARS, RUM 4
import { initMarsRoom } from "./rooms/mars/mars"

// Ladda rooms.json från public-mappen — respektera Vite `base` genom att använda BASE_URL (här fick jag hjälp av Copilot)
const roomsUrl = `${import.meta.env.BASE_URL}rooms.json`
const roomsData = await fetch(roomsUrl).then((r) => r.json())

// Starta Mars-spelet
const marsData = roomsData.rooms[4] // Index 4 = Mars
initMarsRoom(marsData)

// Lyssna på Mars events
window.addEventListener("save-room-result", (e: any) => {
	const result = e.detail
	// Spara till gameState här
	console.log("Mars resultat:", result)
})

window.addEventListener("mars-complete", () => {
	// Laddar nästa
	console.log("Mars klart, gå vidare!")
})
