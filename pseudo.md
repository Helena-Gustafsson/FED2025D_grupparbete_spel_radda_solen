# När sidan laddas

- Visa startsidan (Merkurius)

# Användaren skriver i sitt namn i input och klickar "start"

- Spara spel-status:
  playerName = inputName
  currentRoom = 0
  collectedArtifacts =[]

# Ladda rum (array med alla rum)

# Visa första rummet (Uranus)

- Om användaren klarar rummet:
  Lägg till artefakt i collectedArtifacts
  Öka currentRoom med 1
- Om spelaren inte klarat rummet:
  Game Over
- Spela på nytt?
  -- Om ja:
  Skicka användare till startsida, sätt currentRoom = 0, nollställ array collectedArtifacts, behåll playerName
  -- Om nej:
  Spelet är avslutat "svävar runt i rymden"

- Om fler rum finns kvar att spela:
  Visa nästa rum i ordningen []
- Om alla spel är klarade:
  Gå till Merkurius för att lösa sista steget med hjälp av alla artefakter

### Förslag på struktur i varje rum:

const planets = [
{
name: "Uranus";
question: "Fråga...";
answer: "Svar";
artifact: X

    name: "Jupiter";
    question: "Fråga...";
    answer: "Svar";
    artifact: X

    name: "Saturnus";
    question: "Fråga...";
    answer: "Svar";
    artifact: X

    name: "Mars";
    question: "Vilken planet är känd som den röda planeten?";
    answer: "Mars";
    artifact: X

    name: "Venus";
    question: "Fråga...";
    answer: "Svar";
    artifact: X

    name: "Merkurius";
    question: "xxx";
    answer: "xxx";
    artifact: X

}
]
