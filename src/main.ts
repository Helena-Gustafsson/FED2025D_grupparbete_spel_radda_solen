import "./style.css"
import { showJupiterRoom } from "./rooms/jupiter/jupiter"

showJupiterRoom()

import { initVenus } from "./rooms/venus/venus.ts"

import { initSaturn } from "./rooms/saturn/saturn"


initSaturn()

initVenus({ container: document.getElementById("venus")!, gridSize: 4 })
