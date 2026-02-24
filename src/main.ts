import "./style.css"

import { initUranusRoom } from "./rooms/uranus/uranus.ts"
import { showJupiterRoom } from "./rooms/jupiter/jupiter"
import { initSaturn } from "./rooms/saturn/saturn"
import { initVenus } from "./rooms/venus/venus.ts"

initUranusRoom() // Startar rummet Uranus när sidan laddas

showJupiterRoom()

initSaturn()

initVenus({ container: document.getElementById("venus")!, gridSize: 4 })
