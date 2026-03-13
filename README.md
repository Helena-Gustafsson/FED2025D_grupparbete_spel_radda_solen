# Rädda Solen

## Om projektet

Detta är ett grupparbete i kurserna Agilt projektarbete och JavaScript på Front End Developer-utbildningen.

Spelet är ett webbaserat escape room med rymdtema. Spelaren får ett uppdrag av The Galactic Council: Rädda solsystemet innan solen exploderar.

Man reser mellan planeter, löser spel och pussel, och försoker få så bra tid och poäng som möjligt.

## TL;DR

- Genre: Escape room / minispel
- Tema: Solsystemet
- Mål: Ta dig genom alla planeter och lös sista kodlåset på Merkurius
- Fokus: JavaScript (Typescript), DOM, spel-logik, samarbete i team/agila metoder

## Team

Projektet startade med 6 medlemmar och lämnades in av 4:

- Märta
- Gustav
- Lottie
- Helena

## Beskrivning

- Flera olika minispel i olika rum
- Global timer och poängsystem
- Spelflöde mellan planeterna
- High-score och sparad spelstatus
- Tangentbordsstöd (tab, enter och i flera spel piltangenter/space)

## Spelupplägg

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
        4. Öppna adressen som visas i terminalen

### Scripts

    - npm run dev: startar projektet lokalt
    - npm run build: bygger projektet for produktion
    - npm run preview: kör den byggda versionen lokalt

### Tillgänglighet och responsivitet

Spelet är i huvudsak byggt för desktop, men är responsivt och fungerar på mindre skärmar.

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

## Förbättringar framöver

Om projektet skulle utvecklas vidare:

1. Addera samtliga krav som var i uppgiften som behövde bortprioriteras pga bortfall av gruppmedlemmar
2. Fler nivåer/svårighetsgrader
3. Bättre mobilanpassning för alla spel
4. Fler tester för spel-logik och poäng
5. Ljud, animationer och fler visuella effekter

### Bilder

#### START

![START](https://github.com/user-attachments/assets/96f7ef08-3e45-4531-b933-112f25f6f574)
Start sidan, Om oss, Logg-in, Välkommen/Neptunus

#### URANUS

![URANUS](https://github.com/user-attachments/assets/260413a5-3bec-40f4-ac45-7094dc479df8)

#### SATURNUS

![SATURNUS](https://github.com/user-attachments/assets/5744692e-a424-4c55-9c16-f156fe2c0d5b)

#### JUPITER

![JUPITER](https://github.com/user-attachments/assets/38726565-e6bb-40b3-850b-7005efbbad05)

#### MARS

![MARS](https://github.com/user-attachments/assets/55610d1e-8eac-4123-ab37-2f16b06ed7c0)

#### JORDEN

![JORDEN](https://github.com/user-attachments/assets/d44e55c8-98b0-4067-870c-2df3ec83ab1e)

#### VENUS

![VENUS](https://github.com/user-attachments/assets/609cd013-6811-41f0-8904-953663c5bc46)

#### MERKURIUS

![MERKURIUS](https://github.com/user-attachments/assets/b7d20b52-17a9-4135-9970-ecca672188cb)

#### GAME OVER - LYCKAT RESULTAT!

![GAME_OVER_LYCKAT](https://github.com/user-attachments/assets/a87b5a41-64aa-4115-b31f-e45a96c84866)

#### GAME OVER - MISSLYCKAT RESULTAT...

![GAME_OVER_MISSLYCKAT](https://github.com/user-attachments/assets/e7f59855-2000-4599-8b23-cdf715080c81)

#### HIGHSCORE

<img width="1905" height="911" alt="image" src="https://github.com/user-attachments/assets/096641db-f988-49ea-b70f-da7731c3db21" />

#### LIGHTHOUSE & VALIDERING

![Lighthouse](image.png)

![HTML validering](image-1.png)

![CSS validering](image-2.png)
