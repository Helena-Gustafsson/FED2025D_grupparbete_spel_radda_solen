## GAMESTATE

### Sparas genom hela spelet i LS

{
playerName: string,  
currentRoom: number,  
collectedArtifacts: [
{roomId: 0, artifact: "NÅGONTING", correct: true},
{roomId: 1, artifact: "NÅGONTING", correct: false},
{roomId: 2, artifact: "NÅGONTING", correct: false},
{roomId: 3, artifact: "NÅGONTING", correct: false},
{roomId: 4, artifact: "NÅGONTING", correct: false},
{roomId: 5, artifact: "NÅGONTING", correct: false},
{roomId: 6, artifact: "NÅGONTING", correct: false},
],  
roomsCompleted: [true, false, false, false, false, galse, false, osv],  
totalScore: number,  
roomScores: [1, 2, 3, ...],  
totalTime: number,  
roomTimes: [1,2,3 ...]  
}

## FLÖDET

## Visa startsida (Neptunus)

### 1. Startsidan laddas

- Kontrollera localStorage vid laddning

> **Om gameState finns:**
> "Välkommen tillbaka, [namn]!"

- "Fortsätt där du slutade (tex. planet 2 av 5)"
- Visa progressbar baserat på roomsCompleted
- Knapp: "Fortsätt"
- Knappt: "Börja om" (ska rensa gameState men behålla highscore och namn)

> **Om ingen gameState finns:**

- Visa spelets titel + introduktions-text?
- Visa input för namn (krav)
- "Start"- knapp (kan förslagsvis vara inaktiv tills namnet är ifyllt?)
- Visa DD highscore-lista? (OBS TOP 10!)

### 2. Användaren startar spelet

- Spara playerName i gameState
- Spara gameState till LS
- Visa "Välkommen, [namn!]"
- Starta en timer (som ska räkna uppåt under hela spelet)
- Ladda in informationen vi har lagrat i de olika rummen  
  **(Det är här jag emnade att vi borde kunna göra det för alla rum i en och samma .json fil för att behålla samma struktur på alla rum)**

### 3a. Ladda in och Loopa varje rmum

_(i ordningen: Uranus, Saturnus, Jupiter, Mars, Jorden, Venus, Merkurius)_

> Ladda in rum

- Hämta rumsdata från rooms.json (namn, beskrivning, maxScore på just det rummet osv.)
- Visa planet-namn + beskrivning
- Knapp: "Starta rummet"
- När spelaren klickar "starta":
- Starta en timer för rummet (räkna upp)
- Visa utmaningen/spelet på skärmen

### 3b. Användarens resultat

#### Om rätt svar/banan avklarad

- Stoppa room-timer
- Beräkna poängen (antar att vi räknar tiden på något sätt? Se nedan)

  > roomScore = maxScore - (rumTimer i sekunder \* penaltyPerSecond) roomScore = max(0, roomScore) <- kan aldrig bli negativt!!

- Spara i gameState

  > collectedArtifacts[currentRoom] = { correct: true, artifact: rätt artefakt }

        roomsCompleted[currentRoom] = true
        roomScores[currentRoom] = roomScore
        roomTimes[currentRoom] = rumTimer
        totalScore += roomScore
        totalTime = total-timer

- Spara gameState till LS
- Uppdatera progressbaren
  Visa "Rätt! Du hittade artefakten: [den-hittade-artefakten]"
- Visa roomScore + tid
- Knaapp: "Fortsätt" -> Steg 3c

#### Om fel svar/ spelaren ger upp

- Spelaren väljer att gå vidare utan artefakt
- Spara i gameState att denne gjort så

  > collectedArtifacts[currentRoom] = { correct: false, artifact: null }

        roomsCompleted[currentRoom] = false
        roomScores[currentRoom] = 0
        roomTimes[currentRoom] = rumTimer

- Spara gameState till LS
- Uppdatera progressbar
- Visa "Du fick vidare utan artefakt... "
- Knapp "Fortsätt" -> Steg 3c

### 3c. Vad händer efter ett avslutat rum?

#### Om fler rum finns kvar (cuttentRoom < totalRooms - 1):

- currentRoom += 1
- Spara gameState till LS -> gå till nästa rum (tillbaka i loopen, alltså steg 3).

#### Om det inte finns fler rum (currentRooms === totalRooms - 1)

- Steg 4

### 4. Slutpusslet (Merkurius)

- Stoppa total-timer
- Spara totalTime i gameState
- Visa alla samlade artefakter med status rätt eller fel
- Visa den uppdaterade progressbaren

#### Om alla artefakkter är correct: true:

- SLutpusslet går att lösa fullt ut
- Visa "Du har alla artefakter" Lös slutpusslet!"
- [Slutpussel - logiken här]
- Gå till steg 5a (vid lyckat slut)

#### Om några artefakter saknas eller är felaktiga

- slutpusslet går att försöka lösa (krav från Jenni)
- "Du saknar rätt artefakter från: [lista de rum som det gäller]
- "Du kan spela om dessa rum eller försöka ändå"
- Knapp: Per fekaltigt rum "Spela om [planet]"  
  Vid klick -> gå till steg 3 [& specifikt rum]
- Knapp: "försök ändå" = [Slutpussel-logik med sämre resultat]  
  -> Gå till 5a eller 5b beroende på resultat.

### 5. Slutskärm

#### Lyckat resultat

- "Du klarade det, [namnet]!"
- Visar: totalScore + totalTime
- Visar: sammanfattning per rum (poäng + tid)
- Kontrollera om spelaren når top 10 i highscore:  
  om ja:
  Uppdatera highscore-listan (top 10)
- Visar: uppdaterad highscore-lista (top 10)
- Knapp: "Spela igen"
  Vid klick: återställ gameState, behåll namn + highscore
- Knapp: "Nytt spel"
  Vid klick: återställ allt, gå till startsida

### 5b. Misslyckat resultat

- "Du har tyvärr inte lyckats lösa spelet, [namn]... "
- Visar: samlade artefakter
- Knapp per felaktigt rum: "Spela om [planet-namn]"
- Knapp: "Börja om från början" - > återställ gameState, behåll namn
- Knapp: "Avsluta" -> visa "lost-in-space"-vy

## Timers

**Total-timer:**

- Startar: När spelet startar (först i steg 2)
- Pausar: när slutskämrne visas
- Visas: den ska vara synlig under hela spelet
- Sparas: totalTime i gameState

**Room-timer:**

- Startar: När spelaren klickar "Starta spelet"
- Stoppar: När rummet är klart eller spelaren ger upp
- Visas: synlig i rummet
- Sparas: i roomTimes[currentRoom] i gameState

## Poängsystem

_Ska vara samma poängsystem i alla rum (krav från Jenni)_

roomScore = maxScore - (sekunder \* penaltyPerSecond)  
roomScore = max(0, roomScore) <- det ser till att det aldrig blir ett negativt scorevärde

Exempel. (maxScore=1000, penalty=10):
Löser rum på 20 sek -> 1000 - 200 = 800p
Löser rum på 60 sek -> 1000 - 600 = 400p
Löser rum på 120 sek -> 1000 - 1200 = 0

totalScore= summan av alla roomScores

## Highscore

#### Struktur i LS

highScoreList = [
{name: "Lars", score: 3333, time: 111},
{name: "Erik", score: 2222, time: 222},
{name: "Anna", score: 1111, time: 333}
]

#### Uppdateringar:

- Efter varje lyckats spel
- Jämför ny score med befintlig lista
- Om en ny spelare nåt top 10 = ersätts den med lägst poäng

#### Vart ska det visas?

- Startsidan
- Slutskärmen

#### Rensningen (det hemliga hacket)

- **BESTÄMMA TILLSAMMANS I GRUPP, dokumentera det här**

_Lotties förslag: dubbelklicka någonstans på sidan så det triggar en alert där man skriver i "RESET"_

## Progressbar

Beräkning:

Uppdateras:

- Efter att varje rum har genomförts (oavsett prestation)
- Ska visas/vara synligt under hela spelet

## Spela om ett rum

Tillgänglig:

- På Merkurius om artefakr är correkt: false
- Knapp: "Spela om [planet-namn]"

Flöde:

- Gå till det specifika rummet (steg 3)
- Spela om BARA det rummet
- Rätt svar -> uppdatera BARA det rummets sdata i gameStaet
- återvänd per automatik till Merkurius
- Övriga rum påverkas inte

## Reset

Reset spelet (knapp alltid synlig, tex. i headern?)

- Rensa gameState rån LS
- Stoppa alla timers
- Nollställ progressbar
- gå till startsida
- OBS: highscore SKA INTE påverkas av reset!!!!

**_reset hiigh-score (vårt hemliga hhack)_**

## Om-sida

Visas/döljs via knapp i navigation (display:none/block).
Lottie: Note to self: _Typ som när jag gjorde varukorgen?_
Sidan ska fortfarande vara på index.html

innehåll:

- Beskrivning av spelet
- Teammedlemmar + github-länkar?
- Tekniker som använts
- Vad vi i teamet har lärt oss

# Förslag på struktur i varje room.json:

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
