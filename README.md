# Giulio Salada — portfolio

Portfolio personale realizzato con React e Vite.

## Avvio in locale

Installa [Node.js](https://nodejs.org/) e, dalla cartella principale del repository, esegui:

```bash
npm install
npm run dev
```

## Build

Il progetto è configurato per il repository `JulsSal99/Giulio-Salada-sito`.
Per creare la build:

```bash
npm run build
```

## Pubblicazione su GitHub Pages
Fai un nuovo Branch chiamato `gh-pages`. Qui ci andrà il pubblicato. I file pubblicabili sono generati nella cartella `dist`. 

Se vuoi fare a mano, copia la `dist` sul branch `gh-pages` per pubblicare.

In alternativa puoi eseguire:
```bash
npm run deploy
```
Che copierà la `dist` nel branch `gh-pages` in automatico.
