import "./sun.css"
import successVideo from "./sun_success.mp4"
import failureVideo from "./sun_failure.mp4"

import { calculateTotalScore } from "../../shared/storage"
import { globalTimer } from "../../global_timer"

const container = document.getElementById("sun-room")

// function markSunRoomCompleted(event: Event) {
// 	showEnding(event as CustomEvent<{ success: boolean }>)
// }

export function initSunRoom(winner: boolean) {
	if (!container) return

	showEnding(winner)

	// window.addEventListener("MERCURY_ROOM_COMPLETED", markSunRoomCompleted)

	//knappen som laddar om hela spelet
	container
		.querySelector(".sun-restart")
		?.addEventListener("click", restartGame)

	//test ta bort sen!!!
	createDebugButtons()
}

//test ta bort sen!!!
function createDebugButtons() {
	const successBtn = document.createElement("button")
	successBtn.textContent = "VUNNIT"
	successBtn.style.position = "fixed"
	successBtn.style.top = "20px"
	successBtn.style.right = "20px"
	successBtn.style.zIndex = "9999"

	successBtn.onclick = () => {
		window.dispatchEvent(
			new CustomEvent("MERCURY_ROOM_COMPLETED", { detail: { success: true } }),
		)
	}

	const failBtn = document.createElement("button")
	failBtn.textContent = "FÖRLORAT"
	failBtn.style.position = "fixed"
	failBtn.style.top = "60px"
	failBtn.style.right = "20px"
	failBtn.style.zIndex = "9999"

	failBtn.onclick = () => {
		window.dispatchEvent(
			new CustomEvent("MERCURY_ROOM_COMPLETED", { detail: { success: false } }),
		)
	}

	document.body.appendChild(successBtn)
	document.body.appendChild(failBtn)
}

// slutskärmen som visas bereoende på om spelaren lyckas eller misslyckas
function showEnding(success: boolean) {
	container?.classList.remove("hidden")

	// const { success } = event.detail

	const video = container?.querySelector(".sun-video") as HTMLVideoElement
	const description = container?.querySelector(
		".sun-description",
	) as HTMLElement

	if (success) {
		video.src = successVideo
		video.play()

		const totalSecond = Math.round(globalTimer.getTime() / 1000)

		const minutes = Math.floor(totalSecond / 60)
		const seconds = totalSecond % 60

		description.textContent = `Bra jobbat! Du klarade alla utmaningar och räddade solen! Ditt totala poäng är: ${calculateTotalScore()}
			Totala tiden: ${minutes}:${seconds.toString().padStart(2, "0")}`
	} else {
		video.src = failureVideo
		video.play()

		description.textContent =
			"Tyvärr misslyckades du med uppdraget och solen exploderade!"
	}
}

function restartGame() {
	location.reload()
	localStorage.removeItem("gameState")
}
