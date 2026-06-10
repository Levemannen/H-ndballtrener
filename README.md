# Håndballøkta

En enkel, mobilvennlig webapp for håndballtrenere som vil lage gode økter raskt.

## Kjør lokalt

```bash
npm install
npm run dev
```

Åpne deretter `http://localhost:3000`.

## Last opp enkelt til GitHub Pages

For enklest mulig publisering kan du laste opp disse filene i roten av et GitHub-repo:

- `index.html`
- `manifest.webmanifest`
- `icon.svg`
- `offline.html`
- `sw.js`
- `exercise-bank-example.json` er valgfri, men nyttig som mal for egne øvelsesbanker

Da trenger du ikke endre filnavn. GitHub Pages starter automatisk på `index.html`.

## Importere øvelsesbanker

Appen kan importere JSON-filer med øvelser. Bruk `exercise-bank-example.json` som mal.
Du kan også eksportere øvelsesbanken fra appen og dele filen med andre trenere.

## Innhold i første versjon

- Øvelsesbank med 10 eksempeløvelser
- Planlegger for 60, 75 og 90 minutter
- Alder, fokusområde, antall spillere og antall trenere
- Favoritter for øvelser og økter
- Legg til, rediger og slett øvelser
- Endre rekkefølge og varighet i økt
- Kopier, skriv ut og del økt
- Lokal lagring i nettleseren
- PWA-støtte med manifest, ikon og enkel offline-side
