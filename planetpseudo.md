# MARS - Rum 4

## Berättelse

Du har landat på Mars och hittar en övergiven forskningsstation. Dörren är låst med en krypteringskod som du måste knäcka för att komma vidare.

---

## Utmaning

**Typ:** Krypterings-pussel

**Beskrivning:** Spelaren får ett meddelande som ska avkodas till en sifferkod.

**Exempel:**

```
"Varje bokstav har ett nummer: A=1, B=2, C=3..."
"Vad blir MARS?"

M = 13
A = 1
R = 18
S = 19
Summa: 51
```

Spelaren skriver sitt svar i ett input-fält och klickar "Lås upp dörren".

---

## Artefakt

- **Typ:** Siffra
- **Rätt artefakt:** "51"
- **Fel artefakt:** `null` (sparas om spelaren ger upp)

---

## Spelflöde för rummet

### 1. Rummet laddas

```
→ Hämta rumsinfo från rooms.json (namn, beskrivning, rätt svar)
→ Visa intro-skärm med beskrivning
→ Knapp: "Starta rummet"
```

### 2. Rummet startar (när spelaren klickar "Starta")

```
→ Starta timer (räknar upp sekunder)
→ Visa pusslet:
    - Instruktion: "Varje bokstav = nummer, räkna ut MARS"
    - Input-fält för svar
    - Knapp: "Lås upp dörren"
    - Knapp: "Gå vidare utan artefakt"            // kanske kan ta bort detta om man inte ska kunna lämna rummet utan att klara det ?????
```

### 3. Spelaren svarar

**OM RÄTT (svar = "51"):**

```
→ Stoppa timer
→ Beräkna poäng: 1000 - (sekunder × 10)
→ Visa feedback: "🎉 Rätt! Dörren öppnas..."
→ Spara i gameState:
    - artifact: "51"
    - correct: true
    - score: beräknad poäng
    - time: sekunder
→ Visa resultat-skärm med tid + poäng
→ Knapp: "Fortsätt" → nästa rum
```

**OM FEL:**

```
→ Timer fortsätter ticka
→ Visa feedback: "Fel kod! Försök igen."
→ Om försök >= 3: visa ledtråd
→ Spelaren kan fortsätta försöka
```

### 4. Spelaren ger upp (klickar "Gå vidare utan artefakt")

```
→ Visa bekräftelse: "Säker? Du går vidare utan artefakt"
→ Om JA:
    → Stoppa timer
    → Spara i gameState:
        - artifact: null
        - correct: false
        - score: 0
        - time: sekunder
    → Visa resultat-skärm
    → Knapp: "Fortsätt" → nästa rum
```

---

## Tekniska detaljer

### Variabler som behövs:

```javascript
roomTimer = 0 // Sekunder sedan start
attempts = 0 // Antal försök??? ska de räknas in??
correctAnswer = "51" // Från rooms.json
maxScore = 1000 // Från rooms.json
```

### Poängberäkning:

```javascript
score = 1000 - (roomTimer × 10)
score = max(0, score)  // Viktigt, se till att detta aldrig blir negativt!!!

Exempel:
10 sek → 1000 - 100 = 900 poäng
60 sek → 1000 - 600 = 400 poäng
```

### Vad som sparas till gameState:

```javascript
collectedArtifacts[0] = {
  roomId: 0,
  artifact: "51" eller null,
  correct: true eller false
}

roomScores[0] = poäng
roomTimes[0] = sekunder
roomsCompleted[0] = true eller false
```

---

## Frågor till gruppen

**Prioritet 1 (måste bestämmas):**

- [ ] Håller vi 1000 max poäng och -10 per sekund i ALLA rum?
- [ ] Ska vi visa någon ledtråd någon gång?

**Prioritet 2 (bra att veta):**

- [ ] Hur ska slutpusslet på Merkurius använda alla siffror?
- [ ] Ska vi göra animationer mellan rum? (eller direkt bytte?)

---

## Enkelt flödesschema

```
START
  ↓
Visa intro + beskrivning
  ↓
Klick "Starta" → Timer börjar
  ↓
Visa pussel + input
  ↓
Spelaren skriver svar
  ↓
┌─────────────┐
│  Rätt svar? │
└──┬──────┬───┘
   │ JA   │ NEJ
   ↓      ↓
Stoppa   Visa fel
timer    försök igen
   ↓         ↓
Beräkna   Ledtråd?
poäng     (om 3+ försök)
   ↓         ↓
Spara    Fortsätt
resultat  försöka
   ↓         ↑
Visa      (loop)
resultat
   ↓
Klick "Fortsätt"
   ↓
NÄSTA RUM
```

---

## Vad som behöver kodas i Mars:

**HTML:**

- [ ] Intro-sektion (titel, beskrivning, start-knapp)
- [ ] Game-section (timer, poäng, pussel, input, knappar)
- [ ] Resultat-section (tid, poäng, fortsätt-knapp)

**JavaScript:**

- [ ] Läsa data från rooms.json
- [ ] en funktion för att Starta/stoppa timer
- [ ] Räkna ut poäng
- [ ] Kolla om svar är rätt
- [ ] Visa rätt/fel feedback (hur?)
- [ ] Spara resultat
- [ ] Skicka signal till main.ts när klart

**mars.css :**

- [ ] (från main.css) Layout för intro, game, resultat
- [ ] (från main.css) Knappar och input-fält
- [ ] Mars färgschema (rött/orange)???
- [ ] Feedback-meddelanden (grön/röd)

---
