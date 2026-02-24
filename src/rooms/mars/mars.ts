import "./mars.css"
export function initMarsRoom(roomData: RoomData): void

const section = document.getElementById("mars-room")
section!.style.display = "block"

startGame()
function startGame() {
	// här kommer spellogiken
	function endGame(score: number) {
		window.dispatchEvent(
			new CustomEvent("room-complete", {
				detail: {
					id: roomData.id,
					score,
					artifactCollected: true, // eller false beroende på om spelaren samlade artefakten
				},
			}),
		)
	}
}
