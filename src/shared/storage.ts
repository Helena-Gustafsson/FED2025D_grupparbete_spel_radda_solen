interface IGameState {
	playerName: string
	scores: number[]
	currentRoom: string | null
	elapsedTime: number
}

const STORAGE_KEY = "gameState"

function saveGameState(state: IGameState) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const defaultState = {
	playerName: "",
	scores: [],
	currentRoom: null,
	elapsedTime: 0,
}

function getGameState(): IGameState {
	try {
		const stateString = localStorage.getItem(STORAGE_KEY)
		if (stateString) {
			return JSON.parse(stateString) as IGameState
		} else {
			return defaultState
		}
	} catch (error) {
		console.error("Error parsing game state from localStorage: ", error)
		return defaultState
	}
}

function savePlayerName(name: string) {
	const state = getGameState()

	state.playerName = name

	saveGameState(state)
}

function getPlayerName(): string {
	const state = getGameState()
	return state.playerName
}

function saveScore(score: number) {
	const state = getGameState()

	state.scores.push(score)

	saveGameState(state)
}

function calculateTotalScore(): number {
	const state = getGameState()

	return state.scores.reduce((total, score) => total + score, 0)
}

function clearGameState() {
	localStorage.removeItem(STORAGE_KEY)
}

function setCurrentRoom(roomId: string) {
	const state = getGameState()
	state.currentRoom = roomId
	saveGameState(state)
}

function getCurrentRoom(): string | null {
	const state = getGameState()
	return state.currentRoom
}

function setElapsedTime(time: number) {
	const state = getGameState()
	state.elapsedTime = time
	saveGameState(state)
}

function getElapsedTime(): number {
	const state = getGameState()
	return state.elapsedTime
}

export {
	savePlayerName,
	getPlayerName,
	saveScore,
	calculateTotalScore,
	clearGameState,
	setCurrentRoom,
	getCurrentRoom,
	setElapsedTime,
	getElapsedTime,
}
