import "./jupiter.css"
/*
# Visa Jupiter-rummet

# Visa en välkomsttext: "Välkommen till Jupiter!"
# Visa en knapp: "Starta plattformsspelet"
# Starta spelet
 - Timer startas, visa timer, nedräkning 3,2,1?

# Visa spelplanen med fyra plattformar från vänster till höger
# Placera spelaren på vänster sida
# Spelmekanik

# Spelaren kan hoppa mellan plattformarna (använd piltangenter eller knappar)
# Om spelaren ramlar ner:
 - Visa "Du ramlade! Försök igen."
# Placera spelaren tillbaka på start
# Om spelaren når högersidan:
 - Visa "Bra jobbat! Du är på andra sidan."

# Artifact-val
# Visa två artifacts (t.ex. en rymdraketvinge och en guldklimp)
# Spelaren väljer en artifact
# Om artifacten är rätt:
 - Spara artifacten som correct: true i gameState
# Om artifacten är fel: spara som fel
 - vid fel artifact får man spela om spelet eftersom slutpusslet inte går att lösa. 
 
# Fortsätt

# Visa en knapp: "Fortsätt till nästa rum"
# Gå vidare till nästa rum i spelet
*/

// =============================================================

export function showJupiterRoom() {
	// ======== Dom Elements ============
	const jupiterSection = document.getElementById("jupiter-room")!

	// ======== HTML STRUCTURE ==========
	jupiterSection.innerHTML = `
  <div class="jupiter-container">
    
    <!-- DEL 1: VÄLKOMST (visas först) -->
    <div id="jupiter-welcome" class="jupiter-screen">
      <h1>🪐 Välkommen till Jupiter Jump!</h1>
      <p>Hoppa mellan plattformarna för att nå andra sidan och hämta objektet! Men pass på för att ramla ner i Jupiters frätande rymdlava!</p>
      <button id="jupiter-start-btn" class="btn-primary">Starta plattformsspelet</button>
    </div>
    
    <!-- DEL 2: SPEL (dold från början) -->
    <div id="jupiter-game" class="jupiter-screen hidden">
    <div id="jupiter-timer" class="timer">Tid: 0s</div>
    <canvas id="jupiter-canvas" width="800" height="400"></canvas>
    <p>Tryck ↑ för att hoppa!</p>
    </div>
    
    <!-- DEL 3: ARTIFACTS (dold från början) -->
    <div id="jupiter-artifacts" class="jupiter-screen hidden">
      <h2>Bra jobbat! Välj en artefakt:</h2>
      <div class="artifact-buttons">
        <button class="artifact-btn" data-artifact="rocket-wing">
          🚀 Rymdraketvinge
        </button>
        <button class="artifact-btn" data-artifact="gold-nugget">
          💎 Guldklimp
        </button>
      </div>
    </div>
    
    <!-- DEL 4: RESULTAT (dold från början) -->
    <div id="jupiter-result" class="jupiter-screen hidden">
      <h2>Resultat</h2>
      <p>Tid: <span id="jupiter-final-time">0</span>s</p>
      <p>Poäng: <span id="jupiter-final-score">0</span></p>
      <button id="jupiter-continue-btn" class="btn-primary">Fortsätt till nästa planet! Skynda på!</button>
    </div>
    
  </div>
`
	// ======== GET ELEMENTS ===========

	const startBtn = document.getElementById("jupiter-start-btn")!
	const welcomeScreen = document.getElementById("jupiter-welcome")!
	const gameScreen = document.getElementById("jupiter-game")!

	// ======= EVENT LISTENERS =========

	startBtn.addEventListener("click", () => {
		welcomeScreen.classList.add("hidden")
		gameScreen.classList.remove("hidden")
		console.log("Spelet startar!")
		startGame()
	})

	let playerX = 20 //Spelarens position på x och y axel
	let playerY = 345
	let playerVelocityY = 0 // Spelarens hastighet uppåt/nedåt

	const keys = { left: false, right: false }

	const platforms = [
		// Array med stenarna
		{ x: 0, y: 350, width: 70, height: 20 },
		{ x: 150, y: 320, width: 20, height: 20 },
		{ x: 320, y: 320, width: 50, height: 20 },
		{ x: 420, y: 330, width: 30, height: 20 },
		{ x: 540, y: 280, width: 30, height: 20 },
		{ x: 200, y: 300, width: 25, height: 20 },
		{ x: 755, y: 300, width: 45, height: 20 },
	]

	function draw() {
		const canvas = document.getElementById(
			"jupiter-canvas",
		) as HTMLCanvasElement
		const ctx = canvas.getContext("2d")! // hämta penseln för att "rita" på canvas

		ctx.clearRect(0, 0, 800, 400) // rensar canvasen från förra bild

		// ritar alla stenar med en loop
		ctx.fillStyle = "#8B4513"
		platforms.forEach((platform) => {
			ctx.fillRect(platform.x, platform.y, platform.width, platform.height)
		})

		// Grön frätande syra
		ctx.fillStyle = "#00FF00"
		ctx.fillRect(0, 380, 800, 20)

		ctx.font = "40px Arial"
		ctx.fillText("🧑‍🚀", playerX, playerY) // placerar min astronaut emoji spelfigur
	}

	function gameLoop() {
		// Applicera gravitation (drar spelaren nedåt)
		playerVelocityY += 0.5

		// Uppdatera spelarens position baserat på hastighet
		playerY += playerVelocityY

		if (keys.right) {
			playerX += 5
		}
		if (keys.left) {
			playerX -= 5
		}

		// (kollision): stoppa på första plattformen
		if (playerY >= 345) {
			playerY = 345
			playerVelocityY = 0
		}

		checkPlatformCollision()

		// Rita om spelet
		draw()

		// Fortsätt loopen
		requestAnimationFrame(gameLoop)
	}

	function checkPlatformCollision() {
		// botten av astronaut
		const playerBottom = playerY
		const playerLeft = playerX
		const playerRight = playerX + 40 //astronautbredd

		for (let platform of platforms) {
			// är astronaut över plattformen?
			const isAbovePlatform =
				playerRight > platform.x && playerLeft < platform.x + platform.width

			const isLanding = // landar astronaut på plattformen?
				playerBottom >= platform.y &&
				playerBottom <= platform.y + 20 &&
				playerVelocityY >= 0

			if (isAbovePlatform && isLanding) {
				playerY = platform.y
				playerVelocityY = 0
				return true // astronaut står på en plattform
			}
		}
		return false // astronaut är i luften
	}

	function startGame() {
		draw() // ritar spelet när det startar
		gameLoop()

		document.addEventListener("keydown", (e) => {
			// lägger till eventlyssnare på piltangenterna
			if (e.key === "ArrowUp") {
				if (playerY === 345) {
					playerVelocityY = -12 // astronaut får kraft uppåt

					console.log("hopp", playerY)
				}
			}
			if (e.key === "ArrowRight") keys.right = true
			if (e.key === "ArrowLeft") keys.left = true
		})
		document.addEventListener("keyup", (e) => {
			if (e.key === "ArrowRight") keys.right = false
			if (e.key === "ArrowLeft") keys.left = false
		})
	}
}
