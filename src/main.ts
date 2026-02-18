import "./style.css"

import { initVenus } from "./rooms/venus/venus.ts"

initVenus({ container: document.getElementById("venus")!, gridSize: 4 })
