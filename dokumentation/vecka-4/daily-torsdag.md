# Daily Standup: torsdag 2026-03-05

Scrum master: Helena 

PROJEKT BILD: 

<img width="1918" height="1028" alt="image" src="https://github.com/user-attachments/assets/22c7f9e9-4e44-4341-bb68-e8d36242ed25" />

## ALLMÄNT ALLA - GRUPPARBETE I GEMENSAMT MÖTE ONSDAG

På gårdagens möte gjorde vi följande: 

- Poängräkning för alla spel som räknas ihop (sparas i local storage men gör inget mer, men ska utvecklas)
- All over timern fixad som funkar i alla rum och pausas mellan spel 
- Merge av game over sidan!
- Vi gick igenom krav listan och gjorde priolistan 
- Vi började med local storage som ska användas för att koppla ihop spelare, poäng, highscore, vilket spel man är i, men behöver utveckla det vidare.
- Avslutade efter en hel dag och inget krav på att göra något indivduellt 
  

## Deltagare

### Märta ✅

### Gustav ✅

### Lottie ✅

### Helena ✅

Jobbade på kvällen med rummet för att ta igen efter läkarbesök i samband med lunchrasten. Tog bort gamla timern och knappen. La återigen fokus så det går att klicka med tangentbord (enter/space på den nya knapparna som startar rummet och går vidare till nästa rum) såg til att inga TS fel fanns kvar efter rensningen. 

## EFTER DAILYN

På dagens möte:

- Tack till gustav för väl genomförd demo
- Alla gav feedback för demon till gruppen enligt instruktion
- Vi gick igenom projektlistan av issues to do och la till det som behövde göras och flyttade det vi gjort
- Gjorde merge av Helena's kod för Uranus innan gemensamt arbete
- Gustav delade skärm och fortsatte ta lead för dagens arbete
- Vi rensade upp koden i alla andra rum och tog bort alla TS errors på main och de rum som hade något typescript klagade på så att sidan ska fungera externt. 
- Vi la in en egen TS fil för handle win som vi importerade i alla rum som hantera både rummen och båda timerna
- Vi hanterade local storage så varje rum sparas efter avklarat spel och rensas om man börjar från början igen. Så ifall man startar om sidan så hamnar man direkt på nästa rum efter senast avklarade rum.
- Vi la även till att den globala timern sparas efter varje rum i local storage så att den totala tiden blir korrekt och behålls efter varje avklarat rum även när man startar om sidan. 
- Vi fixade timerna så att samtliga visar minuter och sekunder.
- Vi la in CSS för alla knappar och rubriker och lite allmän css, dock så har vi fortfarande text vi behöver förstora.  ÄVen våra timers och fonter är nu enhetliga genom alla rum.
- Vi stötte på lite olika problem under resans gång som vi löste :) 
- Vi beslutade att skippa json fil för titel och beskrivning då detta endsast tillför mer arbete då dessa delar redan ligger i vår index.HTML och inte medför några fördelar utan bara onödigt jobb att sätta upp istället för att fylla i texten direkt i HTML filen under H2 och p.
- Friviligt att jobba vidare på valfritt efter en hel dags möte
- Gruppen tackade för gott samarbete! :)
- Mötet avslutat! 






