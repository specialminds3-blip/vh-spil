# Spil og hygge · Vores Hverdag · 1.2.0

Erstatter 1.1.2. Pak ud og upload alle ti filer direkte i den eksisterende
public_html/vh-spil-mappe hos Simply.com (overskriv de eksisterende filer).
Portalen og Android-appen skal ikke ændres. På GitHub Pages kan samme filer
anvendes i repositoryets rod, hvis du ønsker at beholde en testversion dér.

## Fælles topbjælke og admin
Samme VH-topbjælke og logo som de øvrige apps (lokal kopi til offline).
Tryk tre gange hurtigt på logoet for at åbne admin. Alle seks spil vises
som standard. Vælg mindst ét spil, og tryk Gem og afslut. Ændringer gemmes
lokalt. Hjem-knappen i et spil går til spilmenuen, og hjem fra spilmenuen
går til portalen, når spillet er åbent i portalen.

## Seks aktiviteter
- Puslespil: 4/9 brikker, træk med mus/finger eller tryk på brik og plads.
  Hvert gennemført puslespil vises i 6,5 sekunder før næste. Eget billede
  genbruges og forsøges gemt lokalt; Standardbillede fjerner det gemte valg.
- Banko: første tal ved åbning, nyt tal 1,8 sek. efter rigtigt valg,
  en række fejres og fuld plade fejres med konfetti i 8 sek. før ny plade.
- Gæt en lyd: automatisk lyd ved åbning og efter korrekt valg (3 sek.).
  Afspil igen er reserve, hvis browseren blokerer autoplay. Fire indbyggede
  genererede lydklip. Der er ingen ekstern lydtjeneste.
- Malebog: tre motiver og otte farver. Nyt motiv vælges bevidst, så det
  farvelagte billede ikke forsvinder automatisk.
- Find billedet: de oprindelige 16 fotografier, fire valg, ti opgaver pr.
  runde. Ord læses op automatisk, næste opgave efter tre sekunder.
- Vendespil: fire par, otte kort. Nyt spil efter fejring af fuld runde.
  Tidligere gyldige gemte Find billedet- og Vendespil-runder bevares.

Ingen nedtælling eller fejlscore. Automatisk overgang stoppes ved tilbage,
og timerne sættes på pause på skjult side. Ved lav bevægelsesindstilling
vises fejring uden faldende konfetti. Oplæsning bruger eksisterende
Android/Fully-bro som førstevalg, ellers enhedens browserstemme.

Billeder og lyde er indbygget i index.html. Offline-cache 1.2.0 gemmer appens
statiske filer efter første succesfulde besøg på HTTPS. Egne fotos gemmes
ikke på serveren. Lokale indstillinger fra andre domæner følger ikke med.
På iOS/Android kan automatisk lyd være blokeret; brug Afspil igen som reserve.

Opdatering: luk spilappen, genåbn, og genindlæs evt. én ekstra gang, hvis
den gamle service worker stadig kontrollerer siden. Test i Chrome/Safari
og den native VH-app/Fully Kiosk før borgerdrift.
