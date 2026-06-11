# Håndballøkta

Statisk trenerassistent for håndballag. Appen er klar for GitHub Pages og trenger ikke npm, Next, byggsteg eller lokal server.

## Filene du skal laste opp

Alle nødvendige filer ligger rett i hovedmappen:

```text
index.html
app.js
app.css
icon.svg
README.md
```

Du trenger ikke åpne undermapper for å finne publiseringsfilene.

## Åpne lokalt

Dobbeltklikk på `index.html`, eller åpne den i nettleseren.

Appen bruker bare relative stier:

- `./app.css`
- `./app.js`
- `./icon.svg`

Data lagres lokalt i nettleseren med `localStorage`.

## Laste opp til GitHub

1. Opprett et nytt GitHub-repository.
2. Last opp disse filene fra hovedmappen:
   `index.html`, `app.js`, `app.css`, `icon.svg`, `README.md`.
3. Commit endringene.

## Aktivere GitHub Pages

1. Gå til repositoryet på GitHub.
2. Åpne `Settings`.
3. Velg `Pages`.
4. Velg `Deploy from a branch`.
5. Velg branch, for eksempel `main`.
6. Velg publiseringsmappe `/root`.
7. Trykk `Save`.

GitHub Pages åpner `index.html` automatisk.

## Backup

Tidligere prosjektstruktur og gamle filer ligger i `_backup/`. De trengs ikke for publisering, men er beholdt slik at ingenting er slettet.
