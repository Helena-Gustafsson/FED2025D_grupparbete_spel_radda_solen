import { highScores as defaultHighScores } from "./high-scores.json"

const STORAGE_KEY = "highScore"
const MAX_HIGH_SCORES = 10

interface HighScore {
	name: string
	score: number
}

export const highScore = {
	getAll(): HighScore[] {
		try {
			const highScoreString = localStorage.getItem(STORAGE_KEY)

			return highScoreString ? JSON.parse(highScoreString) : []
		} catch (error) {
			console.error("Error getting high scores from localStorage:", error)

			return []
		}
	},

	save(scores: HighScore[]) {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
		} catch (error) {
			console.error("Error saving high scores to localStorage:", error)
		}
	},

	clear() {
		try {
			localStorage.removeItem(STORAGE_KEY)
		} catch (error) {
			console.error("Error clearing high scores from localStorage:", error)
		}
	},

	addOrUpdate(name: string, score: number) {
		const scores = this.getAll()
		const existingScoreIndex = scores.findIndex((s) => s.name === name)

		if (existingScoreIndex === -1) {
			scores.push({ name, score })
		} else if (score > scores[existingScoreIndex].score) {
			scores[existingScoreIndex].score = score
		}

		scores.sort((a, b) => b.score - a.score)

		this.save(scores.slice(0, MAX_HIGH_SCORES))
	},
}

defaultHighScores.forEach((entry: HighScore) => {
	highScore.addOrUpdate(entry.name, entry.score)
})
