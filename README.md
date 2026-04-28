# History Explorer

History Explorer è una web app statica per esplorare connessioni storiche tra personaggi, luoghi ed eventi dal 500 al 2026 tramite mappa interattiva, grafo di relazioni e knowledge base multilingua.

## Demo

- Live demo: https://YOUR-NETLIFY-URL.netlify.app

## Screenshot

![History Explorer screenshot](./docs/screenshot-history-explorer.png)

## Funzionalità

- Mappa interattiva dei personaggi storici
- Filtro per epoca, anno e raggio geografico
- Grafo delle connessioni tra personaggi, città ed eventi
- Supporto multilingua: italiano, inglese, russo
- Registro città con coordinate
- Arricchimento della knowledge base tramite DeepSeek
- Inserimento manuale di personaggi
- Editor protetto della knowledge base
- Export, import e consolidamento del dataset JSON

## Stack

- HTML
- CSS
- JavaScript vanilla
- Leaflet
- vis-network

## Struttura del progetto

- [index.html](index.html): interfaccia principale
- [index.css](index.css): stile dell'app
- [index.js](index.js): logica principale
- [data/medieval_characters_seed.json](data/medieval_characters_seed.json): dataset seed in schema v2
- [SETUP_DEEPSEEK.md](SETUP_DEEPSEEK.md): configurazione DeepSeek
- [readme_regenerate_kb.md](readme_regenerate_kb.md): workflow tecnico per rigenerare la knowledge base

## Dataset

Il dataset usa uno schema v2 con tre entità canoniche:

- places
- events
- characters

Ogni entità supporta label multilingua in:
- it
- en
- ru

Esempio minimale:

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