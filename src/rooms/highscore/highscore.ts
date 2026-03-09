import { highScore } from "../../high-score"

export const container = document.getElementById("high-score") as HTMLElement

function renderHighScore() {
	if (!container) return

	const noScoresMessage = container.querySelector(
		".no-high-scores",
	) as HTMLElement
	const highScoreList = container.querySelector(
		".high-score-list",
	) as HTMLElement

	const scores = highScore.getAll()

	if (scores.length === 0) {
		noScoresMessage.classList.remove("hidden")
		highScoreList.classList.add("hidden")
		return
	}

	noScoresMessage.classList.add("hidden")
	highScoreList.classList.remove("hidden")

	highScoreList.innerHTML = ""

	scores.forEach((entry) => {
		const item = document.createElement("li")
		item.textContent = `${entry.name}: ${entry.score} poäng`
		highScoreList.appendChild(item)
	})
}

function initDom() {
	const backButton = container.querySelector(".high-score-back-button")
	backButton?.addEventListener("click", () => {
		container.classList.add("hidden")
		const startPage = document.getElementById("start-page")
		startPage?.classList.remove("hidden")
	})
}

export function initHighScoreRoom() {
	renderHighScore()
	initDom()
}
