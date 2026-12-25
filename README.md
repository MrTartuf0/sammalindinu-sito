# La pagina di Sammalindinu

È la pagina che presenta il gioco: due lingue, italiano (`/`) e inglese (`/en/`). È fatta con Astro e alla fine diventa una cartella di file semplici, senza server. Non chiama nessun altro sito: caratteri e disegni stanno tutti dentro.

## Cosa serve
Node 22.12 o più nuovo. La prima volta, in questa cartella:

```
npm ci
```

## Guardarla mentre si lavora
```
npm run dev
```
Si apre l'indirizzo che compare. A ogni salvataggio la pagina si aggiorna da sola.

## Cambiare i testi
- `src/testi/it.ts` l'italiano, `src/testi/en.ts` l'inglese. Hanno le stesse voci nello stesso ordine: se ne aggiungi una da una parte, aggiungila anche dall'altra.
- `src/dati/gioco.ts` i numeri (missioni, mezzi, trucchi, strade), i dati dei mezzi del garage e gli indirizzi. Quando il gioco cresce si aggiornano qui. Alcuni numeri sono scritti a parole nei testi («quarantasei mezzi»): vanno cambiati anche lì.
- `src/dati/stornelli.ts` le tre strofe da provare.
- `DONA`, in `src/dati/gioco.ts`, è vuoto: finché resta vuoto la pagina non parla di donazioni.

I pezzi della pagina sono in `src/components`, uno per parte, e l'ordine è in `Pagina.astro`. Colori e misure sono tutti in `src/styles/base.css`.

## Aggiungere un disegno
1. Metti il PNG, con lo sfondo trasparente, in una cartella a parte. Solo disegni nostri, fatti con i modelli del gioco, e solo personaggi inventati.
2. `node strumenti/ritaglia.mjs quella-cartella` toglie il bordo vuoto e lo copia in `src/assets/ill`.
3. Nel pezzo di pagina: `<Ill n="nome-del-file" alt="che cosa si vede" w={[400, 800]} sizes="(max-width: 700px) 90vw, 480px" />`. In `w` vanno le larghezze da preparare, in `sizes` quanto spazio occupa. I formati leggeri li crea Astro.

Le fotografie del gioco stanno in `src/assets/cartoline`.

## Gli altri attrezzi
- `node strumenti/controller.mjs cartella-del-gioco` ricopia il disegno del controller dal gioco, quando cambiano i comandi.
- `node strumenti/copertina.mjs` rifà l'immagine che si vede quando si manda il link (`public/copertina.jpg` e `copertina-en.jpg`). Prima serve `npm run build`, e ci vuole Chrome.
- `node strumenti/anteprima.mjs` crea `anteprima/index.html`: tutta la pagina in un file solo, da aprire con un doppio clic o da mandare a qualcuno senza metterla online. Accanto c'è `en.html`, in inglese. Prima serve `npm run build`.

## Costruirla
```
npm run build
```
Il risultato è nella cartella `dist`.

## Metterla online
Ci pensa GitHub: a ogni `git push` sul ramo `main` la pagina viene costruita e messa su https://mrtartuf0.github.io/sammalindinu-sito/ in un paio di minuti (`.github/workflows/pagina.yml`). Se qualcosa va storto resta online la versione di prima, e nella scheda «Actions» del repository si legge perché.

Per un dominio proprio: si cambia l'indirizzo in `astro.config.mjs` (`SITO` e `BASE`), in `public/robots.txt` e nelle impostazioni «Pages» del repository.

Prima di pubblicare controlla che il tasto «Gioca» apra il gioco giusto (`GIOCO` in `src/dati/gioco.ts`).

## Regole
- Il marchio `public/vit-rocks.svg` non si ridisegna e non si ricolora.
- Niente personaggi veri, marchi veri o testi di canzoni.
- Se una cosa nel gioco non c'è ancora, qui non si scrive.
