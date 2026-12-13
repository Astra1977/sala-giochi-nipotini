# DEV-02 · CHRISTMAS SPECIAL 2026
**Zio Davide Games · Super Nipotini V8.2 · base 6e941f7**

Proposta per BABBO NATALE – MISSIONE REGALI. L'unico sorgente del gioco sarà l'HTML definitivo consegnato da Astra1977/ehy-amico. Attendere il file e una nuova autorizzazione prima di integrare.

![Babbo Natale sorride nella neve accanto a un pacco verde con fiocco dorato. Christmas Special 2026, Babbo Natale – Missione Regali.](card.svg)

## Architettura e collocazione

La home in `index.html` usa `#gameGrid`. In `js/app.js`, renderHome associa dodici pulsanti a coordinate fisse dell'illustrazione 1536 × 1024. I giochi modulari usano un registro, un contesto eliminato da reset e un dialogo comune. `js/catalog.js` e `js/progress.js` governano i percorsi e le 60 medaglie. Aggiungere una tredicesima voce al catalogo legherebbe lo speciale a contatori e schermate che devono rimanere invariati.

Dopo il collaudo, inserire in #home una sezione autonoma dopo la navigazione principale, prima dell'avviso di aggiornamento. Conservare posizione e accessibilità di record, preferiti, collezione e installazione. Usare un h2 “CHRISTMAS SPECIAL 2026” accessibile ai lettori di schermo e un solo pulsante “Apri Babbo Natale – Missione Regali” con immagine decorativa, focus visibile e larghezza fluida fino a 960 px. Nessuna classe .gameCard, nessun collegamento provvisorio. La grafica è una proposta editoriale, senza promesse sulle meccaniche.

## Ingresso, uscita e dati

1. Registrare provenienza, versione, dimensione e SHA-256 del file ricevuto. Verificare che funzioni da sottocartella, senza rete, CDN, worker propri, navigazione della pagina principale o dipendenze aggiuntive. Controllare script e accessi ai dati prima di autorizzare l'esecuzione sullo stesso origin.
2. Preferire un iframe locale con titolo accessibile nel dialogo esistente. Mantiene CSS, DOM e variabili globali separati e consente di conservare il comando “Torna alla sala” fuori dal gioco. Usare un ramo dedicato in render, senza registrare punteggi o riavvio generico. Montare solo all'apertura. Mantenere home inerte, blocco scorrimento e focus iniziale su Indietro. Riservare spazio alla barra anche in orizzontale, usando altezza dinamica e margini di sicurezza.
3. Il gestore Escape del genitore non riceve i tasti nel frame. Per HTML locale revisionato, collegare anche il documento interno a closeGame dopo il caricamento, verificare Tab e Maiusc+Tab tra frame e barra. Rimuovere ascoltatori e frame al reset, interrompere audio e timer, ripristinare focus sulla card. Se manca il documento, mostrare un errore con ritorno sempre disponibile. Verificare risposta HTTP e contenuto in fase di rilascio, poiché load da solo non prova l'avvio.
4. L'iframe sullo stesso origin condivide localStorage. Richiedere al progetto sorgente, se salva dati, la sola chiave JSON versionata `supernipotini.christmas2026.missioneRegali.v1`. Vietare clear globale, scritture su `sala_progress_v8`, `best_*`, preferiti e impostazioni. Nessuna migrazione V8. Salvare ai checkpoint prima dell'uscita, con ripiego in memoria se lo storage è bloccato o pieno. Verificare anche IndexedDB e Cache Storage. Se il file non rispetta il contratto, richiedere correzione a monte. Il prefisso evita collisioni ma non protegge da codice ostile.

## File e aggiornamento PWA

| Fase | File | Intervento |
|---|---|---|
| Ora | docs/christmas-2026/README.md e card.svg | Piano e bozza vettoriale, esclusi dal precache |
| Dopo autorizzazione | assets/christmas-2026/missione-regali.html e card.svg | Copiare HTML approvato e grafica finale insieme |
| Dopo autorizzazione | index.html, css/v82.css, js/app.js | Sezione, dimensionamento, apertura e smontaggio |
| Collaudo futuro | tests/browser.cjs, tests/brand-v82.cjs | Aggiungere casi separati mantenendo le asserzioni sui dodici giochi |
| Generato in futuro | sw.js | Rigenerare con npm run build |

Lasciare invariati home.png (blob Git `8d2f2a2e58f65fff47f4eee65ba16fc5763d3563`), manifest, catalogo, progressione, storage della sala e moduli dei giochi.

`scripts/build-offline.py` include ricorsivamente assets, css, js e icons e genera la versione dai contenuti. Usare il percorso relativo esplicito `./assets/christmas-2026/missione-regali.html` anche sotto /sala-giochi-nipotini/. Il worker serve solo percorsi inventariati. Controllare dimensione aggiuntiva e quota disponibile prima del rilascio. Verificare che l'inventario passi da 40 a 42 risorse se si aggiungono soltanto i due file previsti.

Mantenere `scripts/sw.template.js` e `js/pwa.js` con installazione atomica tramite addAll, attivazione dell'aggiornamento su richiesta e pulizia delle sole vecchie cache dello scope. Distribuire le risorse prima di esporre la card, verificare anche la prima visita senza worker. Se manca un file, bloccare il rilascio. Per ritirare lo speciale ripristinare la home precedente, rigenerare il worker e conservare i salvataggi.

## Piano di accettazione

- Ripetere `npm test`, `npm run test:browser` e `npm run test:v82` dopo la build. Confermare dodici pulsanti, dodici aperture, riavvii e uscite, 60 Biscottini, hash home invariato e zero richieste esterne.
- Confrontare i dati della sala prima e dopo gioco, uscita, riapertura, aggiornamento e reset del solo speciale, usando un profilo con record, preferiti e medaglie. Provare anche storage negato e JSON corrotto.
- Provare smartphone 320–430 px, tablet 768 px e desktop 1280 px, rotazione, touch, tastiera, focus, ritorno ripetuto e sospensione audio. Confermare su Safari iOS/iPadOS e Chrome Android installato.
- Simulare aggiornamento da V8.2, risorsa mancante e quota esaurita. Verificare che la vecchia versione resti utilizzabile. Dopo aggiornamento riuscito riaprire a rete disattivata tutti i giochi e lo speciale, anche dopo chiusura del browser.

Le verifiche sul gioco natalizio e sui dispositivi fisici restano da eseguire alla consegna.

### Risultati DEV-02 sulla base V8.2

Superati 22 test di logica, 22 controlli browser e 7 controlli grafici V8.2. Chromium ha aperto, riavviato e chiuso i dodici giochi a cinque dimensioni e li ha riaperti offline. Verificata separatamente la larghezza della card SVG in Chromium a 320, 360, 390, 430, 768 e 1280 px senza sforamento orizzontale. Nessuna modifica al codice applicativo.
