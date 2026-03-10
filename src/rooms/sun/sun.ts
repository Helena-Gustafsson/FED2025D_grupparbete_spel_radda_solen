import "./sun.css"
import successVideo from "./sun_success.mp4"
import failureVideo from "./sun_failure.mp4"

import { calculateTotalScore, getPlayerName } from "../../shared/storage"
import { globalTimer } from "../../global_timer"
import { highScore } from "../../high-score"

const container = document.getElementById("sun-room")

export function initSunRoom(winner: boolean) {
	if (!container) return

	showEnding(winner)

	container.querySelector(".sun-share")?.addEventListener("click", () => {
		const totalScore = calculateTotalScore()
		const shareText = `Jag räddade solen i och fick ${totalScore} poäng! Kan du slå mitt resultat? https://medieinstitutet.github.io/fed25d-js-intro-grupparbete-the-galactic-council/`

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

	// Knappen som laddar om hela spelet
	container
		.querySelector(".sun-restart")
		?.addEventListener("click", restartGame)
}

// Slutskärmen som visas bereoende på om spelaren lyckas eller misslyckas
function showEnding(success: boolean) {
	container?.classList.remove("hidden")

	const video = container?.querySelector(".sun-video") as HTMLVideoElement
	const title = container?.querySelector(".sun-title") as HTMLElement

	title.textContent = success ? "Grattis!" : "Tyvärr!"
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

		description.innerHTML = `
		<p>Rätt kod! Hotet mot solen stoppades i sista stund. Solsystemet är räddat och planeterna fortsätter sin bana runt solen.<p> 
		
		<p>Det galaktiska rådet tackar dig för att du lyckades genomföra uppdraget.</p>
		
		<p class="small">Totala poäng: ${calculateTotalScore()}</p>
		
		<p class="small">Total tid: ${minutes}:${seconds.toString().padStart(2, "0")}</p>`
	} else {
		video.src = failureVideo
		video.play()

		description.innerHTML = `<p>Fel kod. Uppdraget misslyckades.</p>
			<p>
				Solen exploderade i en gigantisk supernova och hela solsystemet
				utplånades.
			</p>
			<p>Men du kan försöka igen. Starta raketen igen för att rädda solen!</p>`
	}
}

function restartGame() {
	location.reload()
	localStorage.removeItem("gameState")
}
