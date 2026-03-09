import { getPlayerName, setCurrentRoom } from "../../shared/storage"
import "./neptune.css"

const container = document.getElementById("neptune-room")

export function initNeptuneRoom() {
	if (!container) return

	const description = container.querySelector(
		".neptune-description",
	) as HTMLElement

	description.textContent = `Välkommen ${getPlayerName()}! Efter en lång resa genom rymden har du äntligen nått Neptunus. Här börjar ditt äventyr genom solsystemet på riktigt. På varje planet väntar en ny utmaning som tar dig närmare hotet mot Solen. Till sist når du Merkurius, där vi hoppas att du kan stoppa faran. Klicka på knappen för att hoppa tillbaka in i rymdraketen och fortsätta din resa mot nästa planet.`

	container
		?.querySelector(".neptune-button")
		?.addEventListener("click", markNeptuneRoomCompleted)
}

function markNeptuneRoomCompleted() {
	setCurrentRoom("uranus")
	dispatchEvent(new Event("NEPTUNE_ROOM_COMPLETED"))
	container?.classList.add("hidden")
}
