import styles from "./mars.css"

interface SnakeState {

    snake: number []
    food: number[]
    direction: number
    score: number   
}

const GRID_SIZE = 20
const STORAGE_KEY = "mars-snake-state"

let snake: number [] = []
let food: number = 0
let direction: number = 1
let score: number = 0
let intervalId: number | null = null

const container = document.querySelector("mars-room") 

function html(strings: TemplateStringsArray, ...values: unknown[]): string {
    return strings.reduce((acc,str,i) => acc + str + (values[i] ?? ""), "")
}

export function initMarsRoom(): void {
    if (!container) return

    const savedState = loadState()
    if (savedState) {
        snake = savedState.snake
        food = savedState.food
        direction = savedState.direction
        score = savedState.score
    } else [
        resetGame()
}

initDom()
startGame()
}

//function initDom():void {'