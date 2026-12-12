# Palazzo Cartaceo — Sito hotel (template ispirato a un boutique hotel letterario)

Sito statico in **HTML + CSS + JavaScript puri** (nessun framework, nessuna build).
Il layout ricalca la struttura tipica dei siti di hotel boutique: topbar con
scorciatoie, header con logo + menu laterale (hamburger), hero a schermo intero,
barra di prenotazione, sezioni a "capitoli" con immagine e testo alternati,
banner promo, footer completo con recapiti e menu.

> Tutti i testi, i nomi, i prezzi, i recapiti e le immagini sono **segnaposto
> originali**: sostituiscili con i contenuti reali della tua struttura.

## Struttura

```
sito hitel/
├── index.html          IT: home (hero, barra prenotazione, 5 capitoli, offerte, promo)
├── chi-siamo.html      IT: storia + timeline + valori
├── camere.html         IT: 3 schede camere + servizi inclusi
├── galleria.html       IT: griglia foto con lightbox
├── benessere.html      IT: area spa/servizi + orari
├── esperienze.html     IT: 6 esperienze (partner locali e in casa)
├── offerte.html        IT: 3 pacchetti con badge
├── territorio.html     IT: consigli sulla destinazione
├── dove-siamo.html     IT: indirizzo, come arrivare, mappa OpenStreetMap
├── contatti.html       IT: recapiti + modulo richiesta (dimostrativo)
├── pt/                 Le stesse 10 pagine in portoghese (pt-PT)
├── en/                 Le stesse 10 pagine in inglese
├── css/style.css       Tutto lo stile (palette, font in :root, selettore lingua)
├── css/fonts.css       Dichiarazioni @font-face per i font locali
├── js/main.js          Header allo scroll, menu laterale, animazioni, lightbox,
│                       banner promo, modulo demo (condiviso tra le lingue)
├── img/                Immagini segnaposto SVG + favicon
└── fonts/              Cormorant Garamond + Jost (woff2, subset latin)
```

## Lingue

Il sito è trilingue: italiano (radice, predefinita), portoghese del Portogallo (`pt/`) e inglese (`en/`).

- Il selettore lingua è nell'header, a destra (IT / PT / EN): la voce attiva è evidenziata in oro e
  porta l'utente alla stessa pagina nell'altra lingua.
- Nel `<head>` di ogni pagina ci sono i link `hreflang` (it, pt-PT, en, x-default) per i motori di ricerca.
- CSS, JS, immagini e font sono condivisi: per aggiungere contenuti, modifica la pagina italiana e
  riporta la modifica anche nelle corrispondenti pagine in `pt/` e `en/`.

## Come visualizzarlo

Basta aprire `index.html` nel browser (doppio clic), oppure:

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Cosa personalizzare

1. **Nome e testi** — cerca "Palazzo Cartaceo" e i testi con la nota
   "(segnaposto)" in ogni pagina e sostituiscili.
2. **Immagini** — rimpiazza i file in `img/` con foto reali (JPEG/WebP,
   larghezza ≥ 1600 px per hero e capitoli). Mantieni gli stessi nomi file
   oppure aggiorna i riferimenti `src`.
3. **Colori e font** — variabili in `css/style.css` (`:root`):
   `--nero`, `--rosso-scuro`, `--rosso-cupo`, `--avorio`, `--oro`,
   `--font-serif`, `--font-sans`. Palette attuale: nero, rosso scuro e
   avorio con accenti oro.
4. **Recapiti e P.IVA** — header menu laterale, footer, `dove-siamo.html`,
   `contatti.html`.
5. **Mappa** — aggiorna l'URL OpenStreetMap in `dove-siamo.html` con le
   coordinate reali, oppure inserisci un embed di Google Maps.
6. **Prenotazioni** — la barra "Verifica disponibilità" e il modulo contatti
   sono dimostrativi: collegarli a un booking engine (es. GuestCentric,
   Cloudbeds, Wubook,…), a un servizio email (es. Formspree) o a un backend.
7. **Privacy/Cookie** — aggiungi le pagine reali e un eventuale cookie banner
   (i link nel footer sono attualmente `#`).

## Note tecniche

- I font (Cormorant Garamond + Jost) sono scaricati in locale in `fonts/`:
  il sito funziona completamente offline, senza richieste a Google Fonts.
  Sono font variabili (un file per famiglia/stile) con fallback di sistema.
- Le animazioni allo scroll usano `IntersectionObserver` con rispetto di
  `prefers-reduced-motion`.
- Il banner promo è chiusibile e resta chiuso per la sessione
  (`sessionStorage`).
- Nessuna dipendenza JavaScript esterna.
