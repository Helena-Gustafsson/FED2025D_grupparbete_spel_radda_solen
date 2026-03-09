import "./sun.css"
import successVideo from "./sun_success.mp4"
import failureVideo from "./sun_failure.mp4"

import { calculateTotalScore, getPlayerName } from "../../shared/storage"
import { globalTimer } from "../../global_timer"
import { highScore } from "../../high-score"

const container = document.getElementById("sun-room")

// function markSunRoomCompleted(event: Event) {
// 	showEnding(event as CustomEvent<{ success: boolean }>)
// }

export function initSunRoom(winner: boolean) {
	if (!container) return

	showEnding(winner)

	container.querySelector(".sun-share")?.addEventListener("click", () => {
		const totalScore = calculateTotalScore()
		const shareText = `Jag räddade solen i och fick ${totalScore} poäng! Kan du slå mitt resultat? #TheGalacticCouncil https://medieinstitutet.github.io/fed25d-js-intro-grupparbete-the-galactic-council/`

		navigator.clipboard
			.writeText(shareText)
			.then(() => {
				alert(
					"Ditt resultat har kopierats till urklipp! Dela det med dina vänner!",
				)
			})
			.catch((error) => {
				console.error("Kunde inte kopiera texten: ", error)
				alert("Tyvärr kunde ditt resultat inte kopieras. Försök igen!")
			})
	})

	//knappen som laddar om hela spelet
	container
		.querySelector(".sun-restart")
		?.addEventListener("click", restartGame)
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

		container?.querySelector(".sun-share")?.classList.remove("hidden")

		const totalSecond = Math.round(globalTimer.getTime() / 1000)

		const minutes = Math.floor(totalSecond / 60)
		const seconds = totalSecond % 60

		highScore.addOrUpdate(getPlayerName(), calculateTotalScore())

		description.innerHTML = `Den rätta koden stoppade hotet mot Solen i sista stund. Solsystemet är räddat och planeterna fortsätter sin bana runt Solen. Det galaktisk rådet tackar dig för att du lyckades genomföra uppdraget!<br><br>Totala poäng är: ${calculateTotalScore()}<br><br>Totala tiden: ${minutes}:${seconds.toString().padStart(2, "0")}`
	} else {
		video.src = failureVideo
		video.play()

		description.innerHTML =
			"Fel kod. Solen exploderade i en gigantisk supernova och hela solsystemet gick förlorat. <br><br>Men du kan testa att göra om uppdraget. Starta raketen och försök igen!"
	}
}

function restartGame() {
	location.reload()
	localStorage.removeItem("gameState")
}
