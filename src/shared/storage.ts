interface IGameState {
	playerName: string
	scores: number[]
	currentRoom: string | null
}

const STORAGE_KEY = "gameState"

function saveGameState(state: IGameState) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function getGameState(): IGameState {
	const stateString = localStorage.getItem(STORAGE_KEY)

	if (stateString) {
		return JSON.parse(stateString) as IGameState
	}
	return { playerName: "", scores: [], currentRoom: null }
}

function savePlayerName(name: string) {
	const state = getGameState()

	state.playerName = name

	saveGameState(state)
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

export {
	savePlayerName,
	saveScore,
	calculateTotalScore,
	clearGameState,
	setCurrentRoom,
}
