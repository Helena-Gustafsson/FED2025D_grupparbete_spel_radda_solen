import { getPlayerName, setCurrentRoom } from "../../shared/storage"
import "./neptune.css"

const container = document.getElementById("neptune-room")

export function initNeptuneRoom() {
	if (!container) return

	const neptuneHeader = container.querySelector(".neptune-title") as HTMLElement

	neptuneHeader.textContent = `Välkommen ${getPlayerName()}!`

	container
		?.querySelector(".neptune-button")
		?.addEventListener("click", markNeptuneRoomCompleted)
}

function markNeptuneRoomCompleted() {
	setCurrentRoom("uranus")
	dispatchEvent(new Event("NEPTUNE_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
