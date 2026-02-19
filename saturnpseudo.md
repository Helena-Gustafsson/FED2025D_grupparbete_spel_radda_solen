# 🪐 SATURN-MÄRTA - Rum 2 av 7

## Berättelse

Spelaren har landat på Saturnus, där en galaktisk storm har förstört ringarna som omger planeten. För att kunna fortsätta resan genom solsystemet måste spelaren matcha rätt fakta till rätt planet och på så sätt återställa ringarna runt Saturnus.

## Utmaning

Det kommer att vara ett drag and drop pussel/tangentbordsanpassat matchningsspel där spelaren ska dra rätt faktakort till rätt planet.

Spelaren ser:

- 4 planeter (droppzoner)
- 4 faktakort (draggable)

Målet: Matcha fakta till rätt planet

## Artefakt

- Typ: Föremål/Emoji till slutpusslet
- Rätt artefakt: [vad är rätt svar?]
- Fel artefakt: null (sparas om spelaren ger upp)

## Spelflöde för rummet

### Rummet laddas:

- Hämta data från rooms.json
- Starta rum-timer
- Visa instruktionen

### Spelaren svarar:

OM rätt:
→ Visa feedback: Rätt!
→ Markera planeten som klar
→ Ta bort faktakort från spelplanen
→ När alla 4 är korrekt: Feedback (Snyggt jobbat, du är en stjärna! Här får du en artefakt och kan nu resa vidare till nästa planet), Stoppa timer, beräkna poäng, spara artefakt, fortsätt-knapp syns

OM fel:
→ Visa feedback: Fel planet, försök igen (eller ge upp)
→ Spelaren kan försöka igen ELLER ge upp

### Spelaren ger upp:

→ Spara null som artefakt
→ Gå vidare till nästa planet
→ Saturnus kan spelas om senare

## Frågor till gruppen

- Ska man kunna ge upp?
