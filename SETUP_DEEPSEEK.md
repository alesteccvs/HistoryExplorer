# Configurazione DeepSeek per KB v2

## Setup iniziale

1. Ottieni una API key da https://platform.deepseek.com.
2. Apri l'app e usa il pulsante **API Key** nel drawer di arricchimento.
3. Salva la chiave nel browser.

La chiave viene mantenuta solo in `localStorage`.

## Cosa genera ora l'LLM

Le ricerche DeepSeek non producono piu un array legacy di personaggi piatti. Il prompt richiede un payload KB v2 con:
- `places`
- `events`
- `characters`

Ogni entita deve includere label in:
- italiano (`it`)
- inglese (`en`)
- russo (`ru`)

## Requisiti del payload

### Places
- `id` in snake_case ASCII
- coordinate valide `lat/lon`
- `labels.it/en/ru.name`

### Events
- `id` in snake_case ASCII
- `year` tra 500 e 2026
- `placeId` riferito a un luogo esistente
- `labels.it/en/ru.name`
- descrizioni opzionali in `labels.*.description`

### Characters
- `id` in snake_case ASCII
- `birth` e `death` validi
- `birthPlaceId`, `mainPlaceId`, `placeIds`, `eventIds`
- `labels.it/en/ru` con almeno `name`
- campi consigliati: `type`, `description`, `nation`

## Cache e consolidamento

- I risultati confermati vengono salvati in cache locale come payload v2.
- L'import della cache accetta sia payload v2 sia payload legacy, ma i nuovi export vengono generati in v2.
- Il consolidamento finale esporta sempre `places`, `events` e `characters` deduplicati.

## Troubleshooting

### La ricerca non parte
- verifica che la API key sia presente
- controlla che il browser possa chiamare `https://api.deepseek.com`

### Il seed non viene caricato
- verifica che `data/medieval_characters_seed.json` abbia `meta.schemaVersion: 2`
- verifica che il JSON contenga almeno le chiavi `places`, `events`, `characters`

### Un import cache sembra incompleto
- i vecchi export legacy vengono normalizzati solo sui personaggi
- per mantenere luoghi ed eventi canonici, usa export/cache generati dopo il passaggio a schema v2
