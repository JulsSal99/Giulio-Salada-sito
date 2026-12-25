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

## Indicizzazione su Google

Il sito è pubblicato all'indirizzo:

<https://julssal99.github.io/Giulio-Salada-sito/>

La sitemap e il file `robots.txt` sono disponibili rispettivamente a:

- <https://julssal99.github.io/Giulio-Salada-sito/sitemap.xml>
- <https://julssal99.github.io/Giulio-Salada-sito/robots.txt>

Per chiedere a Google di indicizzare il sito:

1. Aggiungi in [Google Search Console](https://search.google.com/search-console/) una proprietà di tipo **Prefisso URL** usando l'indirizzo esatto del sito riportato sopra e completa la verifica della proprietà.
2. Apri la sezione **Sitemap** e invia `sitemap.xml`. Non inviare la homepage come sitemap.
3. Usa **Controllo URL** per controllare la homepage. Se il test dell'URL pubblicato conferma che la pagina è disponibile per Google, seleziona **Richiedi indicizzazione**.
4. Quando modifichi i file SEO o la sitemap, pubblica le modifiche con `npm run deploy`, poi controlla nuovamente gli URL pubblici e, se necessario, invia una nuova richiesta di indicizzazione.

Una richiesta di indicizzazione non garantisce che la pagina venga inserita nei risultati né stabilisce quando accadrà. La scansione e l'indicizzazione possono richiedere tempo; essere indicizzati, inoltre, non garantisce una posizione specifica nei risultati di ricerca.
