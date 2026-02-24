import "./style.css"
import { initUranusRoom } from "./rooms/uranus/uranus"
import { initSaturn } from "./rooms/saturn/saturn"
import { initVenus } from "./rooms/venus/venus"
import { showJupiterRoom } from "./rooms/jupiter/jupiter"

function showSection(sectionId: string) {
	const sections = document.querySelectorAll("main section")

	sections.forEach((section) => {
		section.classList.remove("active")
	})

	const activeSection = document.getElementById(sectionId)
	activeSection?.classList.add("active")
}

const roomInitializers: Record<string, () => void> = {
	"uranus-room": initUranusRoom,
	saturn: initSaturn,
	"jupiter-room": showJupiterRoom,
	venus: () =>
		initVenus({
			container: document.getElementById("venus")!,
			gridSize: 4,
		}),
}

document.addEventListener("DOMContentLoaded", () => {
	showSection("start")

	document.getElementById("login-btn")?.addEventListener("click", () => {
		showSection("login")
	})

	document
		.querySelectorAll<HTMLButtonElement>("[data-room]")
		.forEach((button) => {
			button.addEventListener("click", () => {
				const roomId = button.dataset.room
				if (!roomId) return

				showSection(roomId)

				roomInitializers[roomId]?.()
			})
		})
})
