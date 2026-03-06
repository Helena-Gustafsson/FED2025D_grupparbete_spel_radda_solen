import { highScore } from "../../high-score"

export const container = document.getElementById("high-score") as HTMLElement

function renderHighScore() {
	if (!container) return

	const scores = highScore.getAll()

	if (scores.length === 0) {
		container.textContent =
			"Inga poäng ännu. Spela spelet för att få en plats på topplistan!"
		return
	}

	const list = container.querySelector(".high-score-list") as HTMLElement
	list.innerHTML = ""
	scores.forEach((entry) => {
		const item = document.createElement("li")
		item.textContent = `${entry.name}: ${entry.score} poäng`
		list.appendChild(item)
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
