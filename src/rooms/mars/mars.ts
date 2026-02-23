import "./mars.css"

// ===== KONSTANTER (rätt svar hårdkodat i koden) =====
const CORRECT_ANSWER = marsData.artifact // "51" enligt rooms.json, kan ändras om man vill av någon anledning
const HINT_TEXT =
	"Varje bokstav har ett nummer: A=1, B=2, C=3... Räkna ut MARS!"
const MAX_ATTEMPTS_BEFORE_HINT = 3

// ===== STATE =====
let marsData: any
let roomTimer: number = 0
let timerInterval: any = null
let attempts: number = 0

// ===== DOM REFERENCES =====
const marsRoom = document.querySelector("#mars-room") as HTMLElement // stämma av med samtliga om detta format är ok??
const marsIntro = document.querySelector("#mars-intro") as HTMLElement
const marsGame = document.querySelector("#mars-game") as HTMLElement
const marsResult = document.querySelector("#mars-result") as HTMLElement

// Intro
const marsTitle = document.querySelector("#mars-title") as HTMLElement
const marsDescription = document.querySelector(
	"#mars-description",
) as HTMLElement
const marsStartBtn = document.querySelector(
	"#mars-start-btn",
) as HTMLButtonElement

// Game
const marsTimer = document.querySelector("#mars-timer") as HTMLElement
const marsScore = document.querySelector("#mars-score") as HTMLElement
const marsAnswer = document.querySelector("#mars-answer") as HTMLInputElement
const marsSubmitBtn = document.querySelector(
	"#mars-submit-btn",
) as HTMLButtonElement
const marsSkipBtn = document.querySelector(
	"#mars-skip-btn",
) as HTMLButtonElement
const marsFeedback = document.querySelector("#mars-feedback") as HTMLElement
const marsHint = document.querySelector("#mars-hint") as HTMLElement

// Result
const marsResultTitle = document.querySelector(
	"#mars-result-title",
) as HTMLElement
const marsResultText = document.querySelector(
	"#mars-result-text",
) as HTMLElement
const marsFinalTime = document.querySelector("#mars-final-time") as HTMLElement
const marsFinalScore = document.querySelector(
	"#mars-final-score",
) as HTMLElement
const marsContinueBtn = document.querySelector(
	"#mars-continue-btn",
) as HTMLButtonElement

// ===== EVENT LISTENERS =====
marsStartBtn?.addEventListener("click", startMarsRoom)
marsSubmitBtn?.addEventListener("click", checkAnswer)
marsSkipBtn?.addEventListener("click", skipRoom)
marsContinueBtn?.addEventListener("click", goToNextRoom)

// Enter-tangent
marsAnswer?.addEventListener("keypress", (e) => {
	if (e.key === "Enter") checkAnswer()
})

// ===== EXPORTERAD FUNKTION (kallas från main.ts) =====
export function initMarsRoom(roomData: any): void {
	marsData = roomData

	// Debug: kontrollera att DOM-elementen hittas
	console.log("initMarsRoom called", { roomData })
	console.log("DOM-referenser:", {
		marsRoom,
		marsIntro,
		marsGame,
		marsResult,
		marsTitle,
		marsDescription,
		marsStartBtn,
		marsTimer, // vad heter timern som gustav gjort?
		marsScore,
		marsAnswer,
	})

	// Fyll intro från JSON
	if (marsTitle) marsTitle.textContent = roomData.name
	if (marsDescription) marsDescription.textContent = roomData.description

	// Visa intro (sätt bara om elementen finns)
	if (marsRoom) marsRoom.style.display = "block"
	if (marsIntro) marsIntro.style.display = "block"
	if (marsGame) marsGame.style.display = "none"
	if (marsResult) marsResult.style.display = "none"

	// Återställ
	resetRoomState()
}

// ===== STARTA RUMMET =====
function startMarsRoom(): void {
	// Förhindra att startas flera gånger
	if (timerInterval) return

	// Inaktivera startknappen så användaren inte kan trycka igen
	if (marsStartBtn) marsStartBtn.disabled = true

	marsIntro.style.display = "none"
	marsGame.style.display = "block"

	// Nollställ timer innan start
	roomTimer = 0
	updateTimerDisplay()
	updateScoreDisplay()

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
	marsTimer.textContent = `Tid: ${roomTimer}s`
}

function updateScoreDisplay(): void {
	const currentScore = calculateScore()
	marsScore.textContent = `Poäng: ${currentScore}`
}

function calculateScore(): number {
	const penalty = roomTimer * 10
	const score = marsData.maxScore - penalty
	return Math.max(0, score)
}

// ===== KOLLA SVAR =====
function checkAnswer(): void {
	const playerAnswer = marsAnswer.value.trim()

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
	showFeedback(
		`Det var fel kod, kompis! Försök igen. (Försök ${attempts})`,
		"error",
	)

	if (attempts >= MAX_ATTEMPTS_BEFORE_HINT) {
		marsHint.textContent = `💡 Ledtråd: ${HINT_TEXT}`
		marsHint.style.display = "block"
	}

	marsAnswer.value = ""
	marsAnswer.focus()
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
	marsGame.style.display = "none"
	marsResult.style.display = "block"

	if (success) {
		marsResultTitle.textContent = "Rummet klarat!"
		marsResultText.textContent = `Du hittade artefakten: ${CORRECT_ANSWER}`
	} else {
		marsResultTitle.textContent = "Rummet hoppat över"
		marsResultText.textContent =
			"Du gick vidare utan artefakt. Du kan spela om senare."
	}

	marsFinalTime.textContent = roomTimer.toString()
	marsFinalScore.textContent = score.toString()

	// Skicka resultat till main.ts
	const result = {
		roomId: marsData.id,
		artifact: success ? CORRECT_ANSWER : null,
		correct: success,
		score: score,
		time: roomTimer,
	}

	window.dispatchEvent(new CustomEvent("save-room-result", { detail: result }))
}

// ===== GÅ VIDARE =====
function goToNextRoom(): void {
	marsRoom.style.display = "none"
	window.dispatchEvent(new CustomEvent("mars-complete"))
}

// ===== HJÄLPFUNKTIONER =====
function showFeedback(message: string, type: "success" | "error"): void {
	marsFeedback.textContent = message
	marsFeedback.className = `feedback ${type}`
	marsFeedback.style.display = "block"

	if (type === "error") {
		setTimeout(() => {
			marsFeedback.style.display = "none"
		}, 3000)
	}
}

function resetRoomState(): void {
	roomTimer = 0
	attempts = 0
	marsAnswer.value = ""
	marsFeedback.style.display = "none"
	marsHint.style.display = "none"
	updateTimerDisplay()
	updateScoreDisplay()
	// Återaktivera startknappen
	if (marsStartBtn) marsStartBtn.disabled = false
}
