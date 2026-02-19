import "./style.css"

import { Timer, TimerDisplay } from "./shared/timer"

const timer = new Timer()
const timerDisplayElement = document.getElementById("timer") as HTMLElement
const timerDisplay = new TimerDisplay(timer, timerDisplayElement)

timerDisplay.start()
