# Rigenerazione Knowledge Base v2

Guida al workflow per ricostruire la knowledge base partendo dal seed minimo e usando l'arricchimento LLM nell'app.

## Schema atteso

Il file `data/medieval_characters_seed.json` usa ora lo schema v2:

```json
{
  "meta": {
    "schemaVersion": 2,
    "canonicalLanguage": "it",
    "supportedLanguages": ["it", "en", "ru"]
  },
  "places": [],
  "events": [],
  "characters": []
}
```

Ogni ricerca confermata deve produrre:
- `places`: luoghi canonici con coordinate e label multilingua
- `events`: eventi con `placeId` e label multilingua
- `characters`: personaggi con `birthPlaceId`, `mainPlaceId`, `placeIds`, `eventIds` e `labels.it/en/ru`

## Workflow consigliato

### 1. Parti dal seed minimo
Il repository include un seed v2 minimale con array vuoti. Non serve mantenere retrocompatibilita con il vecchio JSON.

### 2. Pulisci la cache se vuoi rigenerare da zero
Apri l'app, vai in **Guida e Cache** e svuota le chiavi cache gestite dall'app.

### 3. Esegui ricerche LLM
Usa il drawer **Arricchimento KB**:
- ricerca libera per personaggi o gruppi di personaggi
- ricerca strutturata per luogo, periodo e numero massimo di risultati

Le risposte confermate vengono salvate in cache locale come payload KB v2.

### 4. Consolida il database
Da **Guida e Cache** usa **Consolida Nel Database**.

L'export generato contiene:
- `meta` coerente con schema v2
- `places` deduplicati
- `events` deduplicati
- `characters` con riferimenti canonici a place/event

### 5. Sostituisci il seed
Rinomina il file esportato in `medieval_characters_seed.json` e sostituisci `data/medieval_characters_seed.json`.

### 6. Ricarica l'app
Ricarica la pagina per verificare che il loader legga il seed v2 e che la cache locale venga riallineata.

## Note operative

- Il loader accetta solo `meta.schemaVersion = 2`.
- Il formato legacy con `city_registry` e personaggi piatti non viene piu caricato dal seed.
- La cache di ricerca puo ancora importare payload legacy, ma i nuovi export e consolidamenti vengono prodotti in v2.
- Le label multilingua richieste sono sempre `it`, `en` e `ru`.
