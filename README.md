# Spil og hygge – Vores Hverdag

Version 1.1.2 · let sværhedsgrad

En selvstændig dansk webapp med fire spil. Den bruger ingen eksterne biblioteker, serverdatabase, login, sporing eller brugeroprettelse. Oplæsning benytter enhedens egen tekst-til-tale-funktion: Android/Fully-broen først, og browserens tekst-til-tale som reserve.

## Spil

- **Brikbygger 1** – brikkerne falder ét felt hvert andet sekund på et overskueligt spillefelt med 8 × 14 felter. Flyt til venstre/højre, drej eller placér straks. Komplette rækker fjernes. Fire rækker på én gang giver en ekstra fejring. Brug Pause og Få hjælp efter behov.
- **Sudoku 1** – overskueligt 4 × 4-gitter med tallene 1–4. Vælg et felt og tryk på et tal. Hjælp kan udfylde et felt.
- **Vendespil 1** – otte store kort, fire par. Vend to kort ad gangen. Ingen fejl- eller tidstæller.
- **Find billedet 1** – et dansk ord, fire fotografiske billeder og ti opgaver pr. runde. Der er 16 hverdagsmotiver i den første version. Der skal ikke skrives eller bruges tastatur. Forkerte valg giver mulighed for at prøve igen, og gode svar fremhæves med en grøn kant. Efter et rigtigt svar vises den grønne markering i tre sekunder, og næste ord vises automatisk. Næste ord kan også vælges manuelt. Efter sidste ord vises afslutningen automatisk. Få hjælp fremhæver det rigtige billede, og Læs op læser ordet på dansk.

## Opdatering fra 1.1.1

Erstat kun **index.html** og **sw.js** direkte i roden af dit eksisterende vh-spil-repository. README.md er opdateret dokumentation. De øvrige filer er uændrede. Portalen skal ikke ændres. Genindlæs spilappen efter GitHub Pages har publiceret opdateringen.

## Nyt i 1.1.2 – oplæsning

- Spilmenuen, Find billedet, Sudoku og Vendespil prioriterer den native Android/Fully-bro (dansk da_DK), som anvendes af de øvrige VH-apps. Browseroplæsning er reserve til fx Safari.
- Brikbygger anvender spilcontainerens fælles oplæsning, også fra sin indlejrede srcdoc-ramme.
- Oplæsning fra spillet stoppes ved ny oplæsning, tilbage til spilmenu og skjult side. Ved næste ord stoppes en eventuel tidligere oplæsning.
- Ingen ændringer i portalen eller Android-appen er nødvendige for denne rettelse; spil-appen kalder den eksisterende bro direkte. Offline-cache er opdateret til 1.1.2.
- Ingen ændringer i spilstatus, billeder, ikoner eller automatisk overgang efter et rigtigt svar.

Test: simuleret Android/Fully-bro, bro i forældrerammen, dansk browseroplæsning og fejl-fallback, knapper i alle fire spil, stop ved lukning og Brikbygger i srcdoc er kontrolleret. Regressionstest af Find billedet er bestået. Den faktiske lyd på telefon og tablet skal stadig afprøves.

## Nyt i Find billedet 1 (1.1.1)

- Efter et rigtigt valg går spillet automatisk videre efter tre sekunder. Forkerte valg og hjælp starter ikke timeren.
- Næste ord/Se resultat kan stadig vælges manuelt. Et manuelt valg afbryder den automatiske timer, så ingen opgaver springes over.
- Ved tilbagevenden til spilmenuen, skjult side eller nyt spil afbrydes timeren. En gemt løst opgave får tre sekunder igen ved genåbning.
- Efter ti løste opgaver vises stjernen og afrundingen automatisk. Spil igen er stadig et bevidst valg.
- Lokal lagring og billeder er uændrede. Service worker-cache er opdateret til 1.1.1.

Test: Timer, forkert svar/hjælp, manuel overgang, spilmenu, skjult side, nyt spil, ti løste opgaver og genindlæsning er kontrolleret i en simuleret DOM med JS-timere. Fysisk browser-/tablettest udestår.

## Nyt i Brikbygger 1 (1.1.0)

- Brik falder langsomt (2000 ms pr. felt). Brikken får en ekstra faldperiode til at flytte/dreje, når den når bunden. Placér giver omgående landing.
- Et nyt spillefelt (8 kolonner og 14 rækker), næste brik og en tydelig placeringsskygge. Knapperne til venstre, drej, højre og placér ligger umiddelbart under feltet.
- Pause, Få hjælp, Læs op og Nyt spil er samlet nederst. Ved fyldt plade vises en rolig afslutning med mulighed for et nyt spil.
- En ryddet række får en kort farveeffekt og positiv besked. Fire rækker samtidig fejres med gylden ramme, farverig konfetti og en stor besked. Reduceret bevægelse respekteres.
- Spilmenuen og Brikbygger-siden tilpasser sig telefonens synlige højde, også i portalens ramme. Ved korte liggende skærme flyttes status og hjælpeknapper til højre, mens bevægelsesknapperne fortsat er under brættet.
- Spillet gemmes efter hvert fald eller brugerhandling; der falder ikke brikker, mens spilmenuen er åben, siden er skjult eller spillet er sat på pause.

Test: Automatisk fald, flytning, rotation, række-rydning (inklusive fire på én gang), gemning, pause og spilafslutning er testet med simuleret spilmotor og UI. Layoutets gitterstørrelse er beregnet for almindelige små og store mobilvisninger. Den fysiske visning i Safari og Fully Kiosk bør testes på en rigtig enhed.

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

Sudoku 1, Vendespil 1 og Brikbygger 1 er uændrede fra 1.1.0. Find billedet 1 har fået automatisk overgang. Brikbygger 1 blev i 1.1.0 opdateret med en original faldspilsmotor, som bruger de velkendte farver og en blanding af små og større brikker. Hele appen, inklusive den indlejrede Brikbygger-side, CSS og JavaScript, ligger i index.html. Den nye spilstatus gemmes separat fra den tidligere Brikbygger-version, og antallet af tidligere byggede rækker overføres ved første start. Den gamle spilleplade bliver ikke overskrevet. Der er fortsat ikke et centralt adminpanel.
