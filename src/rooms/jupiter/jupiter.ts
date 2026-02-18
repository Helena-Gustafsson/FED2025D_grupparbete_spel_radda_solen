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

	function startGame() {
		const canvas = document.getElementById(
			"jupiter-canvas",
		) as HTMLCanvasElement
		const ctx = canvas.getContext("2d")!
		ctx.fillStyle = "#8B4513" // Stenarna man hoppar på (färg)
		ctx.fillRect(10, 350, 100, 20) // Sten 1 (start)
		ctx.fillRect(150, 320, 20, 20) // Sten 2 (smal!)
		ctx.fillRect(320, 320, 50, 20) // Sten 3
		ctx.fillRect(420, 330, 90, 20) // Sten 4
		ctx.fillRect(540, 280, 70, 20) // Sten 5 (smalast!)
		ctx.fillRect(200, 300, 100, 20) // Sten 9
		ctx.fillRect(680, 300, 120, 20) // Sten 10 (mål!)
		// Grön frätande syra
		ctx.fillStyle = "#00FF00"
		ctx.fillRect(0, 380, 800, 20)

		ctx.font = "40px Arial"
		ctx.fillText("🧑‍🚀", 60, 345)
	}
}
