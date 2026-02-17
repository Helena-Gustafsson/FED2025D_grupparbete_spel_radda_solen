# 🪐 [PLANET-NAMN] - Rum [X] av 7

## Berättelse

[Beskriv vad som händer på planeten och varför spelaren är där]

## Utmaning

[Beskriv typen av utmaning: quiz, pussel, minispel, etc.]

## Artefakt

- Typ: [bokstav / siffra / föremål]
- Rätt artefakt: [vad är rätt svar?]
- Fel artefakt: null (sparas om spelaren ger upp)

## Spelflöde för rummet

### Rummet laddas:

- Hämta data från rooms.json
- Starta rum-timer
- Visa utmaningen

### Spelaren svarar:

OM rätt:
→ [specifik feedback för detta rum]
→ Stoppa timer, beräkna poäng, spara artefakt

OM fel:
→ [specifik feedback + ledtråd]
→ Spelaren kan försöka igen ELLER ge upp

### Spelaren ger upp:

→ Spara null som artefakt
→ Gå vidare

## Frågor till gruppen

- [Skriv eventuella frågor här]
