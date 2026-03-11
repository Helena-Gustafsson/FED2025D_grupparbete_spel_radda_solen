**IMPORTERAR**<br>
Styles för mercury<br>
Global timer och timer display

**HÄMTA element från HTM:**
Mercury-rum container<br>
Inputfält för svar<br>
Knapp för att skicka svar<br>
Feedback-text<br>

### Starta Mercury-rummet

    Nollställ inputfältet
    Göm feedbackmeddelande
    Lägg till eventlyssnare på startknappen
    Lägg till eventlyssnare på nästa planet

### När spelaren klickar på start

    Dölj startskärmen
    Visa alla element i rummet
    Starta den globala timern
    Visa timern på skärmen

### När spelaren skriver en kod och klickar på submit eller trycker Enter

    Hämta spelarens svar från inputfältet

### Om inget svar är skrivet

    Visa felmeddelande: "Skriv in en kod först"
    Avsluta funktionen

### Annars

        Stoppa timern
        Kontrollera om svaret är 135

### Om svaret är rätt

      Markera rummet som klarat
      Skicka ett event som säger att Mercury är klar
      Dölj Mercury-rummet

### Om svaret är fel

      Markera rummet som misslyckat
      Skicka ett event som säger att spelaren förlorade
