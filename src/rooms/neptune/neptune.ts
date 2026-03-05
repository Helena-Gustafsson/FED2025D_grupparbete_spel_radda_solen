import { getPlayerName, setCurrentRoom } from "../../shared/storage"
import "./neptune.css"

const container = document.getElementById("neptune-room")

export function initNeptuneRoom() {
	if (!container) return

	const description = container.querySelector(
		".neptune-description",
	) as HTMLElement

	description.textContent = `Välkommen ${getPlayerName()} till Neptunus! Din nästa utmaning väntar. Klicka på knappen för att fortsätta till nästa rum.`

	container
		?.querySelector(".neptune-button")
		?.addEventListener("click", markNeptuneRoomCompleted)
}

function markNeptuneRoomCompleted() {
	setCurrentRoom("uranus")
	dispatchEvent(new Event("NEPTUNE_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
