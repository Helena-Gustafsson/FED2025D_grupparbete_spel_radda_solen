// mercury.ts

// ===== KONSTANTER (rätt svar hårdkodat) =====
// MERKURIUS = M(13) + E(5) + R(18) + K(11) + U(21) + R(18) + I(9) + U(21) + S(19) = 135
const CORRECT_ANSWER = "135"
const HINT_TEXT = "M=13, E=5, R=18, K=11, U=21, R=18, I=9, U=21, S=19. Addera!"
const MAX_ATTEMPTS_BEFORE_HINT = 3

// ===== STATE =====
let mercuryData: any
let roomTimer: number = 0
let timerInterval: any = null
let attempts: number = 0

// ===== DOM REFERENCES =====
const mercuryRoom = document.querySelector("#mercury-room") as HTMLElement
const mercuryIntro = document.querySelector("#mercury-intro") as HTMLElement
const mercuryGame = document.querySelector("#mercury-game") as HTMLElement
const mercuryResult = document.querySelector("#mercury-result") as HTMLElement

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
const mercurySkipBtn = document.querySelector(
	"#mercury-skip-btn",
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
mercuryStartBtn?.addEventListener("click", startMercuryRoom)
mercurySubmitBtn?.addEventListener("click", checkAnswer)
mercurySkipBtn?.addEventListener("click", skipRoom)
mercuryContinueBtn?.addEventListener("click", goToNextRoom)

// Enter-tangent
mercuryAnswer?.addEventListener("keypress", (e) => {
	if (e.key === "Enter") checkAnswer()
})

// ===== EXPORTERAD FUNKTION =====
export function initMercuryRoom(roomData: any): void {
	mercuryData = roomData

	// Fyll intro från JSON
	mercuryTitle.textContent = roomData.name
	mercuryDescription.textContent = roomData.description

	// Visa intro
	mercuryRoom.style.display = "block"
	mercuryIntro.style.display = "block"
	mercuryGame.style.display = "none"
	mercuryResult.style.display = "none"

	// Återställ
	resetRoomState()
}

// ===== STARTA RUMMET =====
function startMercuryRoom(): void {
	mercuryIntro.style.display = "none"
	mercuryGame.style.display = "block"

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

	if (playerAnswer === CORRECT_ANSWER) {
		handleCorrectAnswer()
	} else {
		handleWrongAnswer()
	}
}

function handleCorrectAnswer(): void {
	stopTimer()
	const finalScore = calculateScore()

	showFeedback("🎉 Rätt! Dörren öppnas...", "success")

	setTimeout(() => {
		showResult(true, finalScore)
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

// ===== GE UPP =====
function skipRoom(): void {
	if (confirm("Är du säker? Du går vidare utan artefakt.")) {
		stopTimer()
		showResult(false, 0)
	}
}

// ===== VISA RESULTAT =====
function showResult(success: boolean, score: number): void {
	mercuryGame.style.display = "none"
	mercuryResult.style.display = "block"

	if (success) {
		mercuryResultTitle.textContent = "✅ Rummet klarat!"
		mercuryResultText.textContent = `Du hittade artefakten: ${CORRECT_ANSWER}`
	} else {
		mercuryResultTitle.textContent = "⚠️ Rummet hoppat över"
		mercuryResultText.textContent =
			"Du gick vidare utan artefakt. Du kan spela om senare."
	}

	mercuryFinalTime.textContent = roomTimer.toString()
	mercuryFinalScore.textContent = score.toString()

	// Skicka resultat till main.ts
	const result = {
		roomId: mercuryData.id,
		artifact: success ? CORRECT_ANSWER : null,
		correct: success,
		score: score,
		time: roomTimer,
	}

	window.dispatchEvent(new CustomEvent("save-room-result", { detail: result }))
}

// ===== GÅ VIDARE =====
function goToNextRoom(): void {
	mercuryRoom.style.display = "none"
	window.dispatchEvent(new CustomEvent("mercury-complete"))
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
