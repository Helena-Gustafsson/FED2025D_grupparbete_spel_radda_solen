import "./mercury.css"

import { globalTimer, globalTimerDisplay } from "../../global_timer"

// ===== KONSTANTER =====
const CORRECT_ANSWER = "135"

// ===== DOM REFERENCES =====
const container = document.querySelector("#mercury-room") as HTMLElement

const mercuryAnswer = document.querySelector(
	"#mercury-answer",
) as HTMLInputElement
const mercurySubmitBtn = document.querySelector(
	"#mercury-submit-btn",
) as HTMLButtonElement
const mercuryFeedback = document.querySelector(
	"#mercury-feedback",
) as HTMLElement
const mercuryHint = document.querySelector("#mercury-hint") as HTMLElement

mercurySubmitBtn?.addEventListener("click", checkAnswer)

// Enter-tangent
mercuryAnswer?.addEventListener("keypress", (e) => {
	if (e.key === "Enter") checkAnswer()
})

// ===== EXPORTERAD FUNKTION =====
export function initMercuryRoom(): void {
	resetRoomState()

	initDom()
}

// ===== KOLLA SVAR =====
function checkAnswer(): void {
	const playerAnswer = mercuryAnswer.value.trim()

	if (!playerAnswer) {
		showFeedback("Skriv in en kod först!", "error")
		return
	}

	globalTimer.stop()
	globalTimerDisplay.stop()

	markMercuryRoomCompleted(playerAnswer === CORRECT_ANSWER)
}

// ===== HJÄLPFUNKTIONER =====
function showFeedback(message: string, type: "success" | "error"): void {
	mercuryFeedback.textContent = message
	mercuryFeedback.className = `feedback ${type}`
	mercuryFeedback.style.display = "block"

	if (type === "error") {
		setTimeout(() => {
			mercuryFeedback.style.display = "none"
		}, 3000)
	}
}

function resetRoomState(): void {
	mercuryAnswer.value = ""
	mercuryFeedback.style.display = "none"
	mercuryHint.style.display = "none"
}

function startNewGame() {
	console.log("Startar nytt spel i Mercury-rummet")

	container?.querySelector(".mercury-start-layer")?.classList.add("hidden")
	container
		?.querySelectorAll(".invisible")
		.forEach((el) => el.classList.remove("invisible"))

	globalTimer.start()
	globalTimerDisplay.start()
	document.querySelector(".global-timer")?.classList.remove("invisible")
}

function initDom() {
	// Lägg till event listeners
	container
		.querySelector(".mercury-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".mercury-next-planet")
		?.addEventListener("click", () => markMercuryRoomCompleted(true))
}

function markMercuryRoomCompleted(winner: boolean) {
	dispatchEvent(
		new CustomEvent("MERCURY_ROOM_COMPLETED", { detail: { success: winner } }),
	)
	container?.classList.add("hidden")
}
