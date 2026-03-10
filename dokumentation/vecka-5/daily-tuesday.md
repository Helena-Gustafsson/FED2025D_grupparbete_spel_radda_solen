# Daily Standup: mondag 2026-03-10

Scrum master: Lottie

PROJEKT BILD:

## ALLMÄNT ALLA

Under måndagen var 3 av 4 gruppmedlemmar krassliga, därmed enades vi om att jobba på egen hand och justera och städa "våra rum", skriva färdigt story-writing och fixa diverse småsaker.

## Deltagare

### Märta ✅

Gjorde klart intro-texter, samt annat små-fix.
Gjorde klart gameover-sidan.
Mergade ovan.
Ska ändra Saturn så att även det spelet startar om efter en nedräkning på 3 sekunder, likt de andra rummen.

### Gustav ✅

Rättade till Jorden och Venus: tog bort överflödiga kommentarer och lade till nya kommentarer som förklarar koden lite bättre. Justerade bort onödig css.
Såg till att även Jorden och Venus sparar till LS på samma sätt som de övriga rummen.

### Lottie ✅

Ändrat texten i Merkurius så den är mer användarvänlig och lättare att förstå vad man faktiskt ska göra.
Skapat och lagt till innehåll i Om oss.

### Helena ✅

Gömt den globala timern så den syns först när Uranus startar.
Såg över CSS och försökte hitta anledningen till varför man behöver scrolla upp/ner på vissa skärmar (mindre),
så om man förslagsvis ändrar till 630px opå samtliga rum så borde det passa bättre på mindre skärmar.
Upptäckte/ändrade på lite onödig space runt solen-rummet.

Förslår annan design på hover på knappar än grå (vore kul om det var annat än grå)

Upptäckte någon oklarhet kring när man tabbar sig fram på sidan och fick inte det att fungera som jag vill. Vill att vi ser över tillgänglighetsaspekten kring detta så det faktiskt fungerar, så man inte ska behöva använda sig av"shift-tab". Något gör att sidan inte vill fokusera på spela-knappen.
(Verkar som den hamnar på "Töm Local Storage"-knappen i debug-menyn)

## EFTER DAILYN

Vi upptäckte att ändringen som Helena gjorde för att gömma timern utanför spelen blev felaktig. Åtgärdade detta så att timern syns varje gång man går in på respektiva spel (inte bara visas när man trycker på den unika knappen "Starta spel" enbart i Uranus)

Jenni har kört feedback med copilot så vi bestämmer oss för att kika på det så fort feedbacken publicerats.
Fram till dess går vi genom det Helena har upptäckt att vi behöver justera gällande tillgängligheten med tab-knapparna.
