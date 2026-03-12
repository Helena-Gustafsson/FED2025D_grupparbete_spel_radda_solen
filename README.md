# Rädda Solen

## Om projektet

Detta är ett grupparbete i kurserna Agilt projektarbete och JavaScript på Front End Developer-utbildningen.

Spelet är ett webbaserat escape room med rymdtema. Spelaren får ett uppdrag av The Galactic Council: Rädda solsystemet innan solen exploderar.

Man reser mellan planeter, löser spel och pussel, och försoker få så bra tid och poäng som möjligt.

## TL;DR

- Genre: Escape room / minispel
- Tema: Solsystemet
- Mål: Ta dig genom alla planeter och lös sista kodlåset på Merkurius
- Fokus: JavaScript, DOM, spel-logik, samarbete i team/agila metoder

## Team

Projektet startade med 6 medlemmar och lämnades in av 4:

- Märta
- Gustav
- Lottie
- Helena

## Funktioner

- Flera olika minispel i olika rum
- Global timer och poängsystem
- Progression mellan planeter
- High-score och sparad spelstatus
- Tangentbordsstöd (tab, enter och i flera spel piltangenter/space)

## Spelupplagg

Spelaren färdas genom planeterna i ordningen:

1. Neptunus: Startsida och spelinfo
2. Uranus: Memory (Helena)
3. Saturnus: Space Invaders (Märta)
4. Jupiter: Plattformsspel (~~Anders~~/Gustav)
5. Mars: Snake (Lottie)
6. Jorden: Lights Off (Gustav)
7. Venus: Slide-pussel (Gustav)
8. Merkurius: Kodlås, sista steget före solen (Lottie)

## Hemligt hack

Till uppgiften hörde att lägga in ett hemligt hack för att tömma high-scoren (LocalStorage).
För att använda sig av detta hack med resultat krävs det att man klickar 5 gånger på "RÄDDA SOLEN". Därefter töms LocalStorage.

## Teknik

- TypeScript
- Vite
- HTML
- CSS
- LocalStorage

### Kom igång lokalt

    Krav:
        - Node.js
        - npm

    Steg:
        1. Klona repot
        2. Installera beroenden med npm install
        3. Starta utvecklingsservern med npm run dev
        4. Oppna adressen som visas i terminalen

### Scripts

    - npm run dev: startar projektet lokalt
    - npm run build: bygger projektet for produktion
    - npm run preview: kor den byggda versionen lokalt

### Tillgänglighet och responsivitet

Spelet är i huvudsak byggt för laptop, men är responsivt och fungerar på mindre skärmar.

Vi har arbetat med grundläggande tillgänglighet, bland annat tangentbordsnavigering.

### Kända begränsningar

- Balans i svårighetsgrad kan variera mellan spelen
- Vissa spel fungerar bäst med tangentbord
- Optimeringar och fler testfall hade kunnat göras med mer tid

### Lärande

Under projektet har vi framför allt tränat på:

- Samarbete i grupp och agila arbetsmetoder
- Planering i sprintar och dagliga standups
- Dela upp ansvar mellan olika spel/rum
- Jobba med större kodbas i TypeScript

### Bilder

ex.
![Startsida](./dokumentation/bild/startsida.png)
![Highscore - ](./dokumentation/bilder/highscore.png)
![Uranus - Memory](./dokumentation/bilder/uranus.png)

## Förbättringar framöver

Om projektet skulle utvecklas vidare:

1. Addera samtliga krav som i uppgiften klassas som "nice to have", eftersom vi mist 2 medlemmar under arbetets gång.
2. Fler nivåer/svårighetsgrader
3. Bättre mobilanpassning för alla spel
4. Fler tester för spel-logik och poäng
5. Ljud, animationer och fler visuella effekter

![Lighthouse](image.png)

![HTML validering](image-1.png)

![CSS validering](image-2.png)
