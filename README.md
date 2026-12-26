# Spil og hygge – Vores Hverdag

Version 1.0.0 · let sværhedsgrad

En selvstændig dansk webapp med fire spil. Den bruger ingen eksterne biblioteker, serverdatabase, login, sporing eller brugeroprettelse. Oplæsning benytter enhedens egen tekst-til-tale-funktion (text-to-speech).

## Spil

- **Brikbygger 1** – byg hele rækker i dit eget tempo. Brikker falder kun, når du trykker Placér. Drej, flyt og få hjælp.
- **Sudoku 1** – overskueligt 4 × 4-gitter med tallene 1–4. Vælg et felt og tryk på et tal. Hjælp kan udfylde et felt.
- **Vendespil 1** – otte store kort, fire par. Vend to kort ad gangen. Ingen fejl- eller tidstæller.
- **Find billedet 1** – et dansk ord, fire fotografiske billeder og ti opgaver pr. runde. Der er 16 hverdagsmotiver i den første version. Der skal ikke skrives eller bruges tastatur. Forkerte valg giver mulighed for at prøve igen, og gode svar fremhæves med en grøn kant. Brugeren går selv videre. Få hjælp fremhæver det rigtige billede, og Læs op læser ordet på dansk.

## Installation på GitHub Pages

1. Opret et nyt offentligt repository med navnet `vh-spil`, hvis det ikke findes i forvejen.
2. Udpak ZIP-filen.
3. Upload **alle filerne i ZIP-filen direkte i repositoryets rod** (så index.html ligger i repositoryets rod, ikke i en ekstra undermappe).
4. Åbn repositoryets **Settings → Pages**, vælg **Deploy from a branch**, vælg `main` og `/ (root)`, og gem. Vent på at GitHub Pages har bygget siden.
5. Hvis du anvender samme GitHub-konto som de andre Vores Hverdag-apps, bliver den forventede adresse:
   `https://specialminds3-blip.github.io/vh-spil/`
6. Tilføj adressen i Vores Hverdag som en app med navnet **Spil og hygge**. Anbefalet visning: portræt; landskab understøttes også. Hvis portalen kræver en liste af faste apps, skal portalens appoversigt suppleres med dette link.

Appen indeholder sin egen spilmenu. Hvis hvert spil skal oprettes som et selvstændigt ikon i portalen, kan der også linkes direkte:

- `https://specialminds3-blip.github.io/vh-spil/?spil=brikbygger`
- `https://specialminds3-blip.github.io/vh-spil/?spil=sudoku`
- `https://specialminds3-blip.github.io/vh-spil/?spil=vendespil`
- `https://specialminds3-blip.github.io/vh-spil/?spil=find-billedet`

Spilmenu-knappen fører tilbage til den samlede appmenu. Brug portalens egen tilbageknap for at gå tilbage til portalen.

## Offline og lokal lagring

- Appen gemmer spilstatus lokalt i browserens localStorage. Det sker på den enkelte enhed, og oplysninger overføres ikke til en server.
- Service workeren gemmer appens HTML, billeder og ikoner på enheden efter første succesfulde indlæsning over HTTPS.
- Når den er tilgængelig offline, fungerer de fire spil uden internet. Dansk oplæsning offline afhænger af den installerede stemme på enheden. Ved indlejring i portalens iframe kan browserens lagrings- og cachepolitik afvige. Test genstart i Fully Kiosk og på iPad.
- Opdater service workerens cacheversionsnavn i sw.js ved næste udgivelse.
- Billederne i Find billedet er originale AI-genererede, fotorealistiske motiver, som ligger lokalt i billeder.webp. Ved en fejl med filen bruges tydelige emoji som reserve.

## Udvikling

Tidligere Brikbygger 1, Sudoku 1 og Vendespil 1 er bevaret. Krydsord er erstattet af Find billedet 1. Hele appen ligger i index.html, inklusive CSS og JavaScript. Brikbygger er indlejret i et iframe og kører sin hidtidige kode. Der er ikke tilføjet et centralt adminpanel til denne enkle første version.
