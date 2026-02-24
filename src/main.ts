import "./style.css"

import { initVenus } from "./rooms/venus/venus.ts"

import { initSaturn } from "./rooms/saturn/saturn"


initSaturn()

initVenus({ container: document.getElementById("venus")!, gridSize: 4 })