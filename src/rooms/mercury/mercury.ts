import "./mercury.css"

import { Timer, TimerDisplay } from "../../shared/timer"

import { globalTimer, globalTimerDisplay } from "../../global_timer"

let timer: Timer
let timerDisplay: TimerDisplay

// ===== KONSTANTER =====
const CORRECT_ANSWER = "135"
const HINT_TEXT = "M=13, E=5, R=18, K=11, U=21, R=18, I=9, U=21, S=19. Addera!"
const MAX_ATTEMPTS_BEFORE_HINT = 3

// ===== STATE =====
let mercuryData: any
let roomTimer: number = 0
let timerInterval: any = null
let attempts: number = 0

// ===== DOM REFERENCES =====
const container = document.querySelector("#mercury-room") as HTMLElement
const mercuryIntro = document.querySelector("#mercury-intro") as HTMLElement
const mercuryGame = document.querySelector("#mercury-game") as HTMLElement
// const mercuryResult = document.querySelector("#mercury-result") as HTMLElement

// Intro
const mercuryTitle = document.querySelector("#mercury-title") as HTMLElement
const mercuryDescription = document.querySelector(
	"#mercury-description",
) as HTMLElement
const mercuryStartBtn = document.querySelector(
	"#mercury-start-btn",
) as HTMLButtonElement

// Game
const mercuryTimer = document.querySelector("#mercury-timer") as HTMLElement
const mercuryScore = document.querySelector("#mercury-score") as HTMLElement
const mercuryAnswer = document.querySelector(
	"#mercury-answer",
) as HTMLInputElement
const mercurySubmitBtn = document.querySelector(
	"#mercury-submit-btn",
) as HTMLButtonElement
const mercuryRestartBtn = document.querySelector(
	"#mercury-restart-btn",
) as HTMLButtonElement
const mercuryFeedback = document.querySelector(
	"#mercury-feedback",
) as HTMLElement
const mercuryHint = document.querySelector("#mercury-hint") as HTMLElement

// Result
const mercuryResultTitle = document.querySelector(
	"#mercury-result-title",
) as HTMLElement
const mercuryResultText = document.querySelector(
	"#mercury-result-text",
) as HTMLElement
const mercuryFinalTime = document.querySelector(
	"#mercury-final-time",
) as HTMLElement
const mercuryFinalScore = document.querySelector(
	"#mercury-final-score",
) as HTMLElement
const mercuryContinueBtn = document.querySelector(
	"#mercury-continue-btn",
) as HTMLButtonElement

// ===== EVENT LISTENERS =====
// mercuryStartBtn?.addEventListener("click", startMercuryRoom)
mercurySubmitBtn?.addEventListener("click", checkAnswer)
// mercuryRestartBtn?.addEventListener("click", restartRoom) // NYTT: Restart istället för skip
// mercuryContinueBtn?.addEventListener("click", goToNextRoom)

// Enter-tangent
mercuryAnswer?.addEventListener("keypress", (e) => {
	if (e.key === "Enter") checkAnswer()
})

// ===== EXPORTERAD FUNKTION =====
export function initMercuryRoom(roomData: any): void {
	timer = new Timer()

	mercuryData = roomData

	mercuryTitle.textContent = roomData.name
	mercuryDescription.textContent = roomData.description

	// container.style.display = "block"
	// mercuryIntro.style.display = "block"
	// mercuryGame.style.display = "none"
	// mercuryResult.style.display = "none"

	resetRoomState()

	initDom()
}

// ===== STARTA RUMMET =====
function startMercuryRoom(): void {
	// mercuryIntro.style.display = "none"
	// mercuryGame.style.display = "block"

	startTimer()
}

// ===== TIMER =====
function startTimer(): void {
	roomTimer = 0
	timerInterval = setInterval(() => {
		roomTimer++
		updateTimerDisplay()
		updateScoreDisplay()
	}, 1000)
}

function stopTimer(): void {
	if (timerInterval) {
		clearInterval(timerInterval)
		timerInterval = null
	}
}

function updateTimerDisplay(): void {
	mercuryTimer.textContent = `Tid: ${roomTimer}s`
}

function updateScoreDisplay(): void {
	const currentScore = calculateScore()
	mercuryScore.textContent = `Poäng: ${currentScore}`
}

function calculateScore(): number {
	const penalty = roomTimer * 10
	const score = mercuryData.maxScore - penalty
	return Math.max(0, score)
}

// ===== KOLLA SVAR =====
function checkAnswer(): void {
	const playerAnswer = mercuryAnswer.value.trim()

	if (!playerAnswer) {
		showFeedback("Skriv in en kod först!", "error")
		return
	}

	attempts++

	markMercuryRoomCompleted(playerAnswer === CORRECT_ANSWER)

	if (playerAnswer === CORRECT_ANSWER) {
		// handleCorrectAnswer()
	} else {
		// handleWrongAnswer()
	}
}

function handleCorrectAnswer(): void {
	stopTimer()
	const finalScore = calculateScore()

	showFeedback("🎉 Rätt! Dörren öppnas...", "success")

	handleWin()

	setTimeout(() => {
		showResult(finalScore)
	}, 2000)
}

function handleWrongAnswer(): void {
	showFeedback(`❌ Fel kod! Försök igen. (Försök ${attempts})`, "error")

	if (attempts >= MAX_ATTEMPTS_BEFORE_HINT) {
		mercuryHint.textContent = `💡 Ledtråd: ${HINT_TEXT}`
		mercuryHint.style.display = "block"
	}

	mercuryAnswer.value = ""
	mercuryAnswer.focus()
}

// ===== STARTA OM RUMMET (NYTT!) =====
function restartRoom(): void {
	if (
		confirm(
			"Är du säker på att du vill starta om rummet? Tiden fortsätter ticka.",
		)
	) {
		// Starta INTE om timer - den fortsätter!
		// Återställ bara input och försök
		attempts = 0
		mercuryAnswer.value = ""
		mercuryFeedback.style.display = "none"
		mercuryHint.style.display = "none"
		mercuryAnswer.focus()

		showFeedback("Rummet återställt. Försök igen!", "error")
	}
}

// ===== VISA RESULTAT (ENDAST VID RÄTT SVAR) =====
function showResult(score: number): void {
	mercuryGame.style.display = "none"
	// mercuryResult.style.display = "block"

	mercuryResultTitle.textContent = "✅ Rummet klarat!"
	mercuryResultText.textContent = `Du hittade artefakten: ${CORRECT_ANSWER}`

	mercuryFinalTime.textContent = roomTimer.toString()
	mercuryFinalScore.textContent = score.toString()
}

// ===== GÅ VIDARE =====
function goToNextRoom(): void {
	container.style.display = "none"

	const finalScore = calculateScore()

	window.dispatchEvent(
		new CustomEvent("room-complete", {
			detail: {
				id: mercuryData.id,
				score: finalScore,
				artifactCollected: true,
			},
		}),
	)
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
	roomTimer = 0
	attempts = 0
	mercuryAnswer.value = ""
	mercuryFeedback.style.display = "none"
	mercuryHint.style.display = "none"
	updateTimerDisplay()
	updateScoreDisplay()
}

function startNewGame() {
	console.log("Startar nytt spel i Mercury-rummet")

	container?.querySelector(".mercury-start-layer")?.classList.add("hidden")
	timer.reset()
	timer.start()
	timerDisplay.start()

	globalTimer.start()
	globalTimerDisplay.start()
}

function initDom() {
	timerDisplay = new TimerDisplay(
		timer,
		container.querySelector(".mercury-timer-display") as HTMLSpanElement,
	)

	// Lägg till event listeners
	container
		.querySelector(".mercury-start-trigger")
		?.addEventListener("click", startNewGame)
	container
		.querySelector(".mercury-next-planet")
		?.addEventListener("click", markMercuryRoomCompleted)
}

function handleWin() {
	timer.stop()
	timerDisplay.stop()

	globalTimer.stop()
	globalTimerDisplay.stop()

	const winLayer = container?.querySelector(".mercury-win-layer")
	const finalTime = container?.querySelector(".mercury-final-time")

	if (finalTime) finalTime.textContent = (timer.getTime() / 1000).toFixed(1)
	winLayer?.classList.remove("hidden")
}

function markMercuryRoomCompleted(winner: boolean) {
	dispatchEvent(
		new CustomEvent("MERCURY_ROOM_COMPLETED", { detail: { success: winner } }),
	)
	container?.classList.add("hidden")
}
