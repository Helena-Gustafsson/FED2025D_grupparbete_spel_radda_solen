# 🪐 SATURN-MÄRTA - Rum 2 av 7

## Berättelse

Spelaren har dragits in på saturnus av en galaktiskt storm. För att kunna fortsätta resan genom solsystemet måste spelaren först skjuta ner stenar som omger raketen och Saturnus, och det innan stenarna träffar raketen eller når marken!

## Utmaning

Spelet är en enklare variant av Space invaders. Spelaren styr en raket som kan röra sig i sidled och skjuta uppåt. Målet är att skjuta ner fem fallande stenar. Om en sten når marken eller nuddar raketen är det game over. Oavsett om spelaren klarar sig eller förlorar kan man välja att spela om eller gå vidare till nästa rum. Men artefakten blir olika beroende på om man vinner eller förlorar.

## Flöde från Uranusrummet

När spelaren klickar på "gå till nästa rum" i Uranusrummet, öppnas Saturnus.

Saturnusrummet innehåller:

- Kort infotext
- En knapp: Starta spelet

## När spelaren klickar på "starta spelet"

När spelaren klickar på "Starta spelet":

Sätt stenarKvar = 5
Sätt speletÄrIgång = true
Starta rumstimer
Visa totaltimer
Visa progressionbar

Skapa raket längst ner på skärmen

Loop medan speletÄrIgång:

    Om det är dags att skapa ny sten:
        Skapa sten högst upp

    Flytta alla stenar nedåt

    Om spelaren trycker vänster/höger:
        Flytta raketen

    Om spelaren trycker space:
        Skapa skott

    Flytta skott uppåt

    Om skott träffar sten:
        Ta bort sten
        Ta bort skott
        Minska stenarKvar med 1

    Om sten träffar raketen:
        speletÄrIgång = false
        Skapa artefakt med status "fel"
        Spara artefakt
        Visa Game Over
        Lås upp "Spela om"
        Lås upp "Gå till nästa rum"

    Om sten når marken:
        speletÄrIgång = false
        Skapa artefakt med status "fel"
        Spara artefakt
        Visa Game Over
        Lås upp "Spela om"
        Lås upp "Gå till nästa rum"

    Om stenarKvar = 0:
        speletÄrIgång = false
        Skapa artefakt med status "rätt"
        Spara artefakt
        Visa "Du har nu räddat Saturnus!"
        Lås upp "Gå till nästa rum"
        Lås upp "Spela om"
