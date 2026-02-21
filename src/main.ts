import "./style.css"
import { setupCounter } from "./counter.ts"
import { initUranusRoom } from "./rooms/uranus/uranus.ts"

initUranusRoom() // Startar rummet Uranus när sidan laddas

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
`

setupCounter(document.querySelector<HTMLButtonElement>("#counter")!)
