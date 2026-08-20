# Prime Cleaning CRM — Fase 1 (MVP)

Gestionale in italiano per la direzione commerciale, contrattuale e operativa di Prime Cleaning:
dashboard direzionale, anagrafica clienti, referenti, cantieri, pipeline Kanban, preventivi (con stampa PDF),
contratti con calcolo automatico della disdetta, catalogo servizi, scadenzario con calendario, attività e follow-up,
ricerca globale (Ctrl+K), notifiche interne, audit trail e ruoli con permessi.

I dati presenti sono **dimostrativi** e vengono generati localmente nel browser.

---

## Avvio locale

```bash
npm install
npm run dev        # ambiente di sviluppo
npm run build      # build di produzione nella cartella dist/
```

Per provare la build localmente:

```bash
npx serve dist
```

## Pubblicazione su GitHub Pages (consigliata)

Il repository include già il workflow **`.github/workflows/deploy-pages.yml`** che compila l'app
con riferimenti relativi (`--base=./`) e la pubblica automaticamente a ogni push.

Una sola configurazione iniziale:

1. Vai nel repository su GitHub → **Settings** → **Pages**;
2. Alla voce **Source** seleziona **GitHub Actions**;
3. Fai un push (o lancia il workflow dalla scheda **Actions**).

Al termine l'app sarà online all'indirizzo indicato nel workflow, tipicamente:
`https://TUO-UTENTE.github.io/NOME-REPOSITORY/`

> **Importante:** non pubblicare il repository così com'è (branch `main` come sorgente Pages):
> verrebbe servito il codice sorgente TypeScript, che il browser non può eseguire.
> Usa sempre il workflow sopra, che pubblica la cartella `dist/` compilata.

### Pubblicazione manuale (alternativa)

```bash
npm run build -- --base=./
```

e carica **il contenuto della cartella `dist/`** su GitHub Pages (branch `gh-pages` o cartella `docs`).
Il flag `--base=./` è indispensabile perché GitHub Pages serve il sito su un sotto-percorso.

## Struttura

```
src/
  data/demo.ts        dati dimostrativi (8 clienti, 15 cantieri, 10 opportunità…)
  store.tsx           stato globale, permessi, audit, notifiche, azioni di business
  types.ts            modello dati relazionale
  components/         kit UI, grafici SVG, layout con ricerca globale
  views/              Login, Dashboard, Clienti, Cantieri, Pipeline, Preventivi…
.github/workflows/    deploy automatico su GitHub Pages
```

Roadmap: Fase 2 (sopralluoghi, documentale, controllo di gestione, export), Fase 3 (assistente AI, automazioni, notifiche email).
