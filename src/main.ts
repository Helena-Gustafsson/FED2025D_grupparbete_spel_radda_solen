import "./style.css"

import { initUranusRoom } from "./rooms/uranus/uranus.ts"
import { showJupiterRoom } from "./rooms/jupiter/jupiter"
import { initSaturn } from "./rooms/saturn/saturn"
import { initVenusRoom } from "./rooms/venus/venus.ts"

initUranusRoom() // Startar rummet Uranus när sidan laddas

showJupiterRoom()

initSaturn()

initVenusRoom()
