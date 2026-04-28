// ==========================================
        // DATI MEDIOEVALI (MOCK DATA)
        // ==========================================
        // NOTA PER ESPANSIONE: Sostituire con query SPARQL a Wikidata
        // Esempio: https://query.wikidata.org/#SELECT%20%3Fperson%20%3FpersonLabel%20%3Fbirth%20%3Fdeath%20%3Fcoord%0AWHERE%20%7B%0A%20%20%3Fperson%20wdt%3AP31%20wd%3AQ5%3B%0A%20%20%20%20%20%20%20%20wdt%3AP569%20%3Fbirth%3B%0A%20%20%20%20%20%20%20%20wdt%3AP570%20%3Fdeath.%0A%20%20OPTIONAL%20%7B%20%3Fperson%20wdt%3AP625%20%3Fcoord.%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22%5BAUTO_LANGUAGE%5D%2Cit%2Cen%22.%20%7D%0A%20%20FILTER(YEAR(%3Fbirth)%20%3E%3D%20500%20%26%26%20YEAR(%3Fdeath)%20%3C%3D%201500)%0A%7D%0ALIMIT%20100
        
        const medievalData = {
            characters: [],
            cityRegistry: new Map(),
            
            places: [
                { id: 'seed_roma', name: "Roma", lat: 41.9028, lon: 12.4964, type: "Capitale Papale", labels: { it: { name: 'Roma' }, en: { name: 'Rome' }, ru: { name: 'Рим' } } },
                { id: 'seed_costantinopoli', name: "Costantinopoli", lat: 41.0082, lon: 28.9784, type: "Capitale Bizantina", labels: { it: { name: 'Costantinopoli' }, en: { name: 'Constantinople' }, ru: { name: 'Константинополь' } } },
                { id: 'seed_parigi', name: "Parigi", lat: 48.8566, lon: 2.3522, type: "Centro Culturale", labels: { it: { name: 'Parigi' }, en: { name: 'Paris' }, ru: { name: 'Париж' } } },
                { id: 'seed_londra', name: "Londra", lat: 51.5074, lon: -0.1278, type: "Capitale Reale", labels: { it: { name: 'Londra' }, en: { name: 'London' }, ru: { name: 'Лондон' } } },
                { id: 'seed_venezia', name: "Venezia", lat: 45.4408, lon: 12.3155, type: "Repubblica Marinara", labels: { it: { name: 'Venezia' }, en: { name: 'Venice' }, ru: { name: 'Венеция' } } },
                { id: 'seed_firenze', name: "Firenze", lat: 43.7696, lon: 11.2558, type: "Comune", labels: { it: { name: 'Firenze' }, en: { name: 'Florence' }, ru: { name: 'Флоренция' } } },
                { id: 'seed_napoli', name: "Napoli", lat: 40.8518, lon: 14.2681, type: "Capitale Regno", labels: { it: { name: 'Napoli' }, en: { name: 'Naples' }, ru: { name: 'Неаполь' } } },
                { id: 'seed_baghdad', name: "Baghdad", lat: 33.3152, lon: 44.3661, type: "Centro Culturale Islamico", labels: { it: { name: 'Baghdad' }, en: { name: 'Baghdad' }, ru: { name: 'Багдад' } } },
                { id: 'seed_gerusalemme', name: "Gerusalemme", lat: 31.7683, lon: 35.2137, type: "Citta Santa", labels: { it: { name: 'Gerusalemme' }, en: { name: 'Jerusalem' }, ru: { name: 'Иерусалим' } } },
                { id: 'seed_aquisgrana', name: "Aquisgrana", lat: 50.7753, lon: 6.0839, type: "Capitale Imperiale", labels: { it: { name: 'Aquisgrana' }, en: { name: 'Aachen' }, ru: { name: 'Ахен' } } },
                { id: 'seed_palermo', name: "Palermo", lat: 38.1157, lon: 13.3615, type: "Capitale Normanna", labels: { it: { name: 'Palermo' }, en: { name: 'Palermo' }, ru: { name: 'Палермо' } } },
                { id: 'seed_cordova', name: "Cordova", lat: 37.8882, lon: -4.7794, type: "Centro Culturale Islamico", labels: { it: { name: 'Cordova' }, en: { name: 'Cordoba' }, ru: { name: 'Кордова' } } }
            ],
            
            events: [
                { name: "Incoronazione Imperiale", year: 800, location: "Roma" },
                { name: "Battaglia di Hastings", year: 1066, location: "Inghilterra" },
                { name: "Prima Crociata", year: 1096, location: "Gerusalemme" },
                { name: "Nascita Universita di Bologna", year: 1088, location: "Bologna" },
                { name: "Magna Carta", year: 1215, location: "Inghilterra" },
                { name: "Sesta Crociata", year: 1228, location: "Gerusalemme" },
                { name: "Nascita Universita di Parigi", year: 1150, location: "Parigi" },
                { name: "Peste Nera", year: 1348, location: "Europa" }
            ]
        };

        // ==========================================
        // INIZIALIZZAZIONE MAPPA
        // ==========================================
        const map = L.map('map').setView([42.5, 12.5], 5);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: 'Â© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        // Marker per personaggi (inizialmente nascosti)
        let characterMarkers = [];
        
        // ==========================================
        // GESTIONE SLIDER E FILTRI
        // ==========================================
        const yearSlider = document.getElementById('yearSlider');
        const epochSelect = document.getElementById('epochSelect');
        const epochBadge = document.getElementById('epochBadge');
        const languageSelect = document.getElementById('languageSelect');
        const radiusSlider = document.getElementById('radiusSlider');
        const yearDisplay = document.getElementById('yearDisplay');
        const radiusDisplay = document.getElementById('radiusDisplay');
        const searchInput = document.getElementById('sparqlSearchInput');
        const searchBtn = document.getElementById('sparqlSearchBtn');
        const clearSelectionBtn = document.getElementById('clearSelectionBtn');
        const searchStatus = document.getElementById('searchStatus');
        const cacheKeyInput = document.getElementById('cacheKeyInput');
        const deleteCacheKeyBtn = document.getElementById('deleteCacheKeyBtn');
        const clearCacheBtn = document.getElementById('clearCacheBtn');
        const exportCacheBtn = document.getElementById('exportCacheBtn');
        const importCacheBtn = document.getElementById('importCacheBtn');
        const consolidateDbBtn = document.getElementById('consolidateDbBtn');
        const importCacheFileInput = document.getElementById('importCacheFileInput');
        const cityRegistryStatus = document.getElementById('cityRegistryStatus');
        const cityRegistryList = document.getElementById('cityRegistryList');
        const addCharacterForm = document.getElementById('addCharacterForm');
        const addFeedback = document.getElementById('addFeedback');
        const setupApiKeyBtn = document.getElementById('setupApiKeyBtn');
        const apiKeyModal = document.getElementById('apiKeyModal');
        const apiKeyInput = document.getElementById('apiKeyInput');
        const apiStatus = document.getElementById('apiStatus');
        const searchReviewModal = document.getElementById('searchReviewModal');
        const searchReviewTitle = document.getElementById('searchReviewTitle');
        const searchReviewSummary = document.getElementById('searchReviewSummary');
        const searchReviewList = document.getElementById('searchReviewList');
        const confirmSearchReviewBtn = document.getElementById('confirmSearchReviewBtn');
        const cancelSearchReviewBtn = document.getElementById('cancelSearchReviewBtn');
        const utilityDrawer = document.getElementById('utilityDrawer');
        const utilityBackdrop = document.getElementById('utilityBackdrop');
        const toggleUtilityDrawerBtn = document.getElementById('toggleUtilityDrawer');
        const closeUtilityDrawerBtn = document.getElementById('closeUtilityDrawer');
        const enrichmentDrawer = document.getElementById('enrichmentDrawer');
        const enrichmentBackdrop = document.getElementById('enrichmentBackdrop');
        const toggleEnrichmentDrawerBtn = document.getElementById('toggleEnrichmentDrawer');
        const closeEnrichmentDrawerBtn = document.getElementById('closeEnrichmentDrawer');
        const structuredSearchForm = document.getElementById('structuredSearchForm');
        const structuredCountInput = document.getElementById('structuredCount');
        const structuredStartYearInput = document.getElementById('structuredStartYear');
        const structuredEndYearInput = document.getElementById('structuredEndYear');
        const structuredPlaceInput = document.getElementById('structuredPlace');
        const expandNetworkBtn = document.getElementById('expandNetworkBtn');
        const networkPopupModal = document.getElementById('networkPopupModal');
        const closeNetworkPopupBtn = document.getElementById('closeNetworkPopupBtn');
        const kbEditorDrawer = document.getElementById('kbEditorDrawer');
        const kbEditorBackdrop = document.getElementById('kbEditorBackdrop');
        const toggleKbEditorDrawerBtn = document.getElementById('toggleKbEditorDrawer');
        const closeKbEditorDrawerBtn = document.getElementById('closeKbEditorDrawer');
        const kbEditorPasswordInput = document.getElementById('kbEditorPasswordInput');
        const kbEditorUnlockBtn = document.getElementById('kbEditorUnlockBtn');
        const kbEditorLockBtn = document.getElementById('kbEditorLockBtn');
        const kbEditorAuthStatus = document.getElementById('kbEditorAuthStatus');
        const kbEditorMain = document.getElementById('kbEditorMain');
        const kbEditorSearchInput = document.getElementById('kbEditorSearchInput');
        const kbEditorListStatus = document.getElementById('kbEditorListStatus');
        const kbEditorList = document.getElementById('kbEditorList');
        const kbEditorSaveBtn = document.getElementById('kbEditorSaveBtn');
        const kbEditorExportBtn = document.getElementById('kbEditorExportBtn');
        const kbEditorFeedback = document.getElementById('kbEditorFeedback');
        const kbFieldId = document.getElementById('kbFieldId');
        const kbFieldName = document.getElementById('kbFieldName');
        const kbFieldBirth = document.getElementById('kbFieldBirth');
        const kbFieldDeath = document.getElementById('kbFieldDeath');
        const kbFieldType = document.getElementById('kbFieldType');
        const kbFieldNation = document.getElementById('kbFieldNation');
        const kbFieldLat = document.getElementById('kbFieldLat');
        const kbFieldLon = document.getElementById('kbFieldLon');
        const kbFieldBirthPlace = document.getElementById('kbFieldBirthPlace');
        const kbFieldCities = document.getElementById('kbFieldCities');
        const kbFieldPlaces = document.getElementById('kbFieldPlaces');
        const kbFieldEvents = document.getElementById('kbFieldEvents');
        const kbFieldDescription = document.getElementById('kbFieldDescription');
        
        const HISTORICAL_BOUNDS = { min: 500, max: 2026 };
        const HISTORICAL_EPOCHS = {
            medieval: { label: 'Medioevo', min: 500, max: 1500, step: 10 },
            moderna: { label: 'Eta moderna', min: 1501, max: 1789, step: 5 },
            contemporary: { label: 'Eta contemporanea', min: 1790, max: 2026, step: 1 },
            all: { label: 'Tutto periodo', min: 500, max: 2026, step: 5 }
        };
        const COUNTRY_BATCHES = [
            ['Italia', 'Francia', 'Germania', 'Spagna', 'Regno Unito'],
            ['Portogallo', 'Polonia', 'Ungheria', 'Repubblica Ceca', 'Austria'],
            ['Russia', 'Ucraina', 'Bielorussia', 'Lituania', 'Romania'],
            ['Turchia', 'Grecia', 'Bulgaria', 'Serbia', 'Croazia'],
            ['Cina', 'Giappone', 'Corea', 'Mongolia', 'Vietnam'],
            ['India', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Nepal'],
            ['Iran (Persia)', 'Iraq', 'Siria', 'Egitto', 'Arabia'],
            ['Armenia', 'Georgia', 'Azerbaigian', 'Kazakhstan', 'Uzbekistan'],
            ['Afghanistan', 'Tagikistan', 'Kirghizistan', 'Myanmar', 'Thailandia'],
            ['Malesia', 'Indonesia', 'Cambogia', 'Laos', 'Filippine']
        ];

        let selectedEpochKey = 'medieval';
        let currentYear = 1000;
        let currentRadius = 500;
        let selectedCharacter = null;
        let selectedCenter = null;
        let radiusCircle = null;
        let remoteCharacters = [];
        let remoteCharacterIdCounter = 10000;
        let isSearchRunning = false;
        let deepseekApiKey = null;
        let pendingSearchReview = null;
        let networkPopupInstance = null;
        let currentNetworkData = null;
        let currentNetworkOptions = null;
        let currentNetworkClickHandler = null;
        let kbEditorAuthenticated = false;
        let kbEditorSelectedId = null;
        const localSearchCache = new Map(); // Cache in memoria per sessione
        const CACHE_VERSION = 1;
        const CACHE_EXPIRY_DAYS = 365;
        const SEED_DATA_PATHS = ['data/medieval_characters_seed.json', 'medieval_characters_seed.json'];
        const SEED_LOCAL_CACHE_KEY = 'medieval_seed_characters_v2';
        const KB_EDITOR_AUTH_STORAGE_KEY = 'kb_editor_authenticated_v1';
        const KB_EDITOR_PASSWORD = localStorage.getItem('kb_editor_password_override') || 'medioevo-admin';
        const DENSITY_WARNING_THRESHOLD = 220;
        const SUPPORTED_LANGUAGES = ['it', 'en', 'ru'];
        const DEFAULT_LANGUAGE = 'it';
        const KB_SCHEMA_VERSION = 2;
        const UI_TRANSLATIONS = {
            it: {
                'page.title': 'History Explorer - Reti e Connessioni Storiche',
                'app.title': 'History Explorer',
                'app.subtitle': "Esplora le connessioni tra personaggi, luoghi ed eventi dal Medioevo all'eta contemporanea (500-2026 d.C.)",
                'controls.epoch': 'Epoca:',
                'controls.period': 'Periodo Storico:',
                'controls.radius': 'Raggio (km):',
                'controls.language': 'Lingua:',
                'epoch.medieval': 'Medioevo',
                'epoch.modern': 'Eta moderna',
                'epoch.contemporary': 'Eta contemporanea',
                'epoch.all': 'Tutto periodo',
                'epoch.medievalOption': 'Medioevo (500-1500)',
                'epoch.modernOption': 'Eta moderna (1501-1789)',
                'epoch.contemporaryOption': 'Eta contemporanea (1790-2026)',
                'epoch.allOption': 'Tutto periodo (500-2026)',
                'buttons.kbEditor': 'Editor KB',
                'buttons.enrichment': 'Arricchimento KB',
                'buttons.tools': 'Menu guida e strumenti',
                'buttons.clearSelection': 'Azzera filtro click',
                'buttons.expand': 'Espandi',
                'buttons.search': 'Cerca',
                'buttons.apiKey': 'API Key',
                'buttons.add': 'Aggiungi',
                'buttons.deleteCacheKey': 'Cancella Chiave',
                'buttons.clearCache': 'Svuota Cache',
                'buttons.exportCacheJson': 'Esporta Cache JSON',
                'buttons.importCacheJson': 'Importa Cache JSON',
                'buttons.consolidateDb': 'Consolida Nel Database',
                'buttons.unlock': 'Sblocca',
                'buttons.lock': 'Blocca',
                'buttons.save': 'Salva',
                'buttons.cancel': 'Annulla',
                'buttons.confirmSave': 'Conferma e salva',
                'buttons.saveChanges': 'Salva modifiche',
                'buttons.exportUpdatedJson': 'Esporta JSON aggiornato',
                'stats.title': 'Statistiche',
                'stats.characters': 'Personaggi',
                'stats.places': 'Luoghi',
                'stats.events': 'Eventi',
                'stats.connections': 'Connessioni',
                'panel.charactersInPeriod': 'Personaggi nel Periodo',
                'panel.network': 'Rete di Connessioni',
                'loading.selectPeriod': 'Seleziona un periodo per vedere i personaggi...',
                'loading.noCharacters': 'Nessun personaggio trovato in questo periodo/area',
                'network.contemporary': 'Contemporanei',
                'network.nonContemporary': 'Non contemporanei',
                'network.infoInitial': 'Clicca su un personaggio per vedere le connessioni con altri personaggi attraverso citta ed eventi comuni.',
                'status.initial': 'Click sulla mappa o su un luogo per filtrare i personaggi per distanza.',
                'status.languageChanged': 'Lingua aggiornata.',
                'status.allPeriodActive': 'Modalita tutto periodo attiva: mostrati i personaggi dal {min} al {max} senza filtro annuale.',
                'status.epochSelected': 'Epoca selezionata: {label} ({min}-{max}).',
                'status.clearSelection': 'Filtro click azzerato. Ora vedi tutti i personaggi del periodo selezionato.',
                'status.cacheKeyRequired': 'Inserisci almeno una chiave cache. Chiavi disponibili: {keys}',
                'status.cacheUpdated': 'Cache aggiornata: {removed}/{total} chiavi rimosse. Dimensione cache: {size} KB.',
                'status.cacheCleared': 'Cache svuotata: {removed} chiavi rimosse. Dimensione cache: {size} KB.',
                'status.cacheExportDone': 'Export completato: {keys} chiavi e {characters} personaggi aggregati.',
                'status.cacheImportDone': 'Import completato: {restored} chiavi cache ripristinate, {inserted} nuovi personaggi inseriti ({scanned} validati).',
                'status.cacheImportFailed': 'Import fallito: {message}',
                'status.consolidationReady': 'Consolidamento pronto: {count} personaggi esportati in JSON database.',
                'status.consolidationFailed': 'Consolidamento fallito: {message}',
                'status.mapClickFilter': 'Filtro attivo dal click mappa: {lat}, {lon} entro {radius} km.',
                'status.densityWarning': 'Attenzione: {count} personaggi visibili. Per migliorare prestazioni, restringi epoca o usa un filtro geografico.',
                'status.wikidataBusy': 'Wikidata occupato (429). Nuovo tentativo tra {seconds}s...',
                'status.seedLoaded': 'Dataset locale caricato: {count} personaggi ({source}).',
                'status.reviewCancelled': 'Aggiunta alla cache annullata dall\'utente.',
                'status.networkExpandMissing': 'Seleziona un personaggio o un luogo per generare la rete prima di espanderla.',
                'status.kbUpdated': 'Entry aggiornata nell\'Editor KB: {name}. City registry +{count} nuove citta.',
                'search.enterName': 'Inserisci un nome per la ricerca.',
                'search.apiMissing': 'API Key DeepSeek non configurata. Clicca su API Key.',
                'search.running': 'Ricerca gia in corso. Attendi il completamento.',
                'search.fromCache': 'Da cache locale: {count} risultati (Cache: {size} KB).',
                'search.runningWithTerm': 'Ricerca in corso per "{term}" con DeepSeek...',
                'search.apiUnauthorized': 'API Key DeepSeek non valida. Controlla le credenziali.',
                'search.emptyResponse': 'Risposta vuota da DeepSeek.',
                'search.invalidJson': 'DeepSeek ha restituito JSON incompleto. Riprova o riduci il numero di risultati richiesti.',
                'search.invalidFormat': 'Formato risposta non valido.',
                'search.noValidResults': 'Nessun personaggio valido trovato. Prova un altro nome.',
                'search.previewReady': 'Anteprima pronta: {count} risultati trovati. Conferma per salvarli in cache.',
                'search.error': 'Errore ricerca: {message}',
                'review.query': 'Query: {query}',
                'review.summary': 'Chiave cache: <strong>{cacheKey}</strong><br>{results} risultati trovati, {newCount} nuovi e {duplicateCount} gia presenti nel database/app.<br>Selezionati ora: <strong>{selected}</strong> ({selectedNew} nuovi, {selectedDuplicates} duplicati da fondere).',
                'review.badgeExisting': 'Gia presente',
                'review.badgeNew': 'Nuovo',
                'review.helpExisting': 'Se selezionato, i dati vengono fusi con la voce esistente.',
                'review.helpNew': 'Se selezionato, il personaggio viene aggiunto e salvato nella cache.',
                'review.noneSelected': 'Nessun risultato selezionato: nessuna chiave cache salvata.',
                'review.saved': 'Chiave cache salvata. {newCount} nuovi risultati aggiunti, {merged} duplicati fusi. Cache: {size} KB.',
                'network.placeSingle': '<strong>{place}</strong>: 1 personaggio collegato nel periodo {year} {era}.<br>Mostrata automaticamente la rete completa di <strong>{name}</strong>.<br><small>Puoi cliccare altri nodi per continuare l\'esplorazione.</small>',
                'network.placeMultiple': '<strong>{place}</strong>: rete dei personaggi visibili nel periodo {year} {era}.<br>Nodi luogo ed evento inclusi, con archi "{edge}" quando i periodi si sovrappongono.<br><small>Clicca un nodo personaggio per passare all\'esplorazione centrata su quel personaggio.</small>',
                'network.characterInfo': '<strong>{name}</strong> e connesso ad altri personaggi attraverso:<br><strong>Citta comuni:</strong> {cities}<br><strong>Eventi:</strong> {events}<br><small>Clicca sui nodi del grafo per esplorare le connessioni</small>',
                'network.eventEmpty': '<strong style="color:#7d3c98;">Evento: {event}</strong><br>Nessun personaggio trovato con questo evento.',
                'api.placeholderSaved': '(API Key gia salvata, lascia vuoto per non cambiarla)',
                'api.invalidKey': 'Inserisci una API Key valida',
                'api.configuredSuccess': 'API Key configurata correttamente',
                'api.configured': 'API Key configurata',
                'api.notConfigured': 'API Key non configurata',
                'feedback.manual.missingRequired': 'Compila nome, tipo e luogo di nascita.',
                'feedback.manual.invalidYears': 'Controlla gli anni: nascita e morte devono essere numeri validi.',
                'feedback.manual.invalidCoordinates': 'Coordinate non valide. Inserisci latitudine e longitudine corrette.',
                'feedback.manual.added': 'Personaggio aggiunto: {name}.',
                'status.manualAdded': 'Nuovo personaggio inserito manualmente: {name}.',
                'feedback.kb.entryRemoved': 'Entry non trovata: potrebbe essere stata rimossa.',
                'feedback.kb.protectedSave': 'Area protetta: sblocca prima di salvare.',
                'feedback.kb.entryMissingSave': 'Entry non trovata, impossibile salvare.',
                'feedback.kb.missingRequired': 'Compila almeno nome, tipo e luogo di nascita.',
                'feedback.kb.invalidYears': 'Anni non validi: controlla nascita e morte.',
                'feedback.kb.invalidCoordinates': 'Coordinate non valide.',
                'feedback.kb.saved': 'Salvato: {name}.',
                'feedback.kb.protectedExport': 'Area protetta: sblocca prima di esportare.',
                'feedback.kb.exportDone': 'Export completato ({count} entry).',
                'feedback.kb.invalidPassword': 'Password non valida.',
                'feedback.kb.accessGranted': 'Accesso autorizzato.',
                'feedback.kb.locked': 'Editor bloccato.',
                'feedback.structured.invalidCount': 'Inserisci un numero personaggi valido (>= 1).',
                'feedback.structured.invalidPeriod': 'Periodo non valido: l\'anno iniziale non puo superare l\'anno finale.',
                'year.ad': 'd.C.',
                'drawer.utility.title': 'Guida e Cache',
                'drawer.utility.cacheTools': 'Strumenti Cache (uso avanzato)',
                'drawer.utility.cacheNote': 'Import/export e pulizia cache per manutenzione o consolidamento dati nel database JSON.',
                'drawer.utility.cityRegistry': 'Registro citta e coordinate',
                'drawer.utility.help': 'Come funziona la ricerca DeepSeek e l\'inserimento personaggi',
                'drawer.utility.help1': 'Clicca su API Key e inserisci la tua chiave API di DeepSeek (https://platform.deepseek.com).',
                'drawer.utility.help2': 'Puoi scrivere sia un nome singolo sia una query libera, ad esempio: max 5 personaggi vissuti a Baghdad tra il 900 e il 1200.',
                'drawer.utility.help3': 'L\'LLM genera dati storici e coordinate geografiche.',
                'drawer.utility.help4': 'I risultati vengono salvati automaticamente in cache locale (localStorage).',
                'drawer.utility.help5': 'Le ricerche duplicate usano i dati in cache, risparmiando crediti API.',
                'drawer.utility.help6': 'Prima di salvare una nuova chiave cache, l\'app mostra un\'anteprima e segnala eventuali duplicati gia presenti nel database.',
                'drawer.utility.help7': 'Con Esporta Cache JSON puoi scaricare i risultati cache per integrarli nel file JSON del database.',
                'drawer.utility.help8': 'Con Importa Cache JSON puoi ricaricare un export precedente e ripristinare risultati/personaggi.',
                'drawer.utility.help9': 'Con Cancella Chiave puoi rimuovere una o piu chiavi cache separate da virgola.',
                'drawer.utility.help10': 'Con Svuota Cache elimini tutte le cache gestite dall\'app (ricerche + seed locale).',
                'drawer.utility.help11': 'Con Consolida Nel Database scarichi un JSON unico gia pronto per sostituire/aggiornare il database locale.',
                'drawer.utility.help12': 'Per aggiungere personaggi manualmente usa il menu Arricchimento KB.',
                'drawer.utility.help13': 'Eventi e altre citta nel modulo si separano con virgola: Roma, Parigi, Napoli.',
                'cityRegistry.status': '{count} citta registrate ({verified} verificate, {estimated} stimate).',
                'cityRegistry.none': 'Nessuna citta disponibile',
                'cityRegistry.verified': 'verificata',
                'cityRegistry.estimated': 'stimata',
                'aria.closeMenu': 'Chiudi menu',
                'aria.closeEnrichment': 'Chiudi arricchimento',
                'aria.closeKbEditor': 'Chiudi editor KB',
                'aria.networkLegend': 'Legenda colori personaggi',
                'aria.closeExpandedNetwork': 'Chiudi rete estesa',
                'drawer.enrichment.title': 'Arricchimento Knowledge Base',
                'drawer.enrichment.searchTitle': 'Ricerca Online (DeepSeek LLM)',
                'drawer.enrichment.structuredTitle': 'Ricerca online con LLM Strutturata',
                'drawer.enrichment.manualTitle': 'Aggiungi Personaggio Manualmente',
                'drawer.enrichment.manualNote': 'Suggerimento: usa citta condivise con altri personaggi per vedere connessioni nel grafo.',
                'drawer.kb.title': 'Editor Knowledge Base (protetto)',
                'drawer.kb.authTitle': 'Accesso con password',
                'drawer.kb.authDescription': 'Questa area consente visualizzazione e modifica delle entry del database.',
                'drawer.kb.note': 'Nota: la password e locale lato client. Per sicurezza reale serve autenticazione lato server.',
                'kb.statusUnlocked': 'Stato: sbloccato',
                'kb.statusLocked': 'Stato: bloccato',
                'kb.initialListStatus': '0 entry',
                'kb.protectedArea': 'Area protetta',
                'kb.visibleEntries': '{visible} entry visibili su {total}',
                'kb.noEntries': 'Nessuna entry trovata.',
                'modal.api.title': 'Configurazione DeepSeek API',
                'modal.api.where': 'Dove prendere la key:',
                'modal.api.step1': '1. Vai su https://platform.deepseek.com',
                'modal.api.step2': '2. Crea un account e accedi',
                'modal.api.step3': '3. Nella sezione API, copia la tua "Secret Key"',
                'modal.api.privacy': 'Nota sulla privacy: la key viene salvata solo nel tuo browser (localStorage), mai inviata a server terzi.',
                'modal.review.title': 'Conferma Risultati LLM',
                'modal.review.description': 'Verifica i risultati prima di salvarli in cache.',
                'modal.network.title': 'Rete di Connessioni - Vista estesa',
                'map.selectedPoint': 'Punto selezionato',
                'network.eventParticipants': '<strong style="color:#7d3c98;">Evento: {event}</strong><br><span style="font-size:0.82rem;color:#475569;">{count} {participantsLabel} - clicca un nome per esplorare:</span><div style="margin-top:0.5rem;max-height:160px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:6px;padding:0.2rem;">{cards}</div>',
                'network.participants.one': 'partecipante',
                'network.participants.many': 'partecipanti',
                'form.cacheKey.placeholder': 'Chiavi cache (es. dante, federico oppure medieval_seed_characters_v2)',
                'form.search.placeholder': 'Es. Dante Alighieri oppure max 5 personaggi vissuti a Baghdad tra il 900 e il 1200',
                'form.structured.count': 'Numero personaggi (obbligatorio)',
                'form.structured.place': 'Luogo (opzionale)',
                'form.structured.startYear': 'Periodo inizio (opzionale)',
                'form.structured.endYear': 'Periodo fine (opzionale)',
                'form.structured.submit': 'Cerca con campi strutturati',
                'form.manual.name': 'Nome',
                'form.manual.type': 'Tipo (es. Re, Poeta)',
                'form.manual.birth': 'Nascita',
                'form.manual.death': 'Morte',
                'form.manual.lat': 'Latitudine',
                'form.manual.lon': 'Longitudine',
                'form.manual.birthPlace': 'Luogo di nascita (es. Firenze)',
                'form.manual.cities': 'Altre citta separate da virgola (opzionale)',
                'form.manual.events': 'Eventi separati da virgola',
                'form.manual.description': 'Breve descrizione',
                'form.kb.password': 'Inserisci password editor',
                'form.kb.search': 'Filtra per nome, luogo o ID',
                'form.kb.id': 'ID',
                'form.kb.name': 'Nome',
                'form.kb.birth': 'Nascita',
                'form.kb.death': 'Morte',
                'form.kb.type': 'Tipo',
                'form.kb.nation': 'Nazione',
                'form.kb.lat': 'Latitudine',
                'form.kb.lon': 'Longitudine',
                'form.kb.birthPlace': 'Luogo di nascita',
                'form.kb.cities': 'Citta (separate da virgola)',
                'form.kb.places': 'Luoghi (separati da virgola)',
                'form.kb.events': 'Eventi (separati da virgola)',
                'form.kb.description': 'Descrizione',
                'form.api.placeholder': 'Incolla la tua DeepSeek API Key',
                'edge.visited': 'visito',
                'edge.participated': 'partecipo',
                'edge.presentAt': 'presente a',
                'edge.contemporaryAt': 'contemporaneo a',
                'unknown': 'Sconosciuto'
            },
            en: {
                'page.title': 'History Explorer - Historical Networks and Connections',
                'app.title': 'History Explorer',
                'app.subtitle': 'Explore connections among people, places and events from the Middle Ages to the contemporary age (500-2026 CE)',
                'controls.epoch': 'Period:',
                'controls.period': 'Historical period:',
                'controls.radius': 'Radius (km):',
                'controls.language': 'Language:',
                'epoch.medieval': 'Middle Ages',
                'epoch.modern': 'Modern age',
                'epoch.contemporary': 'Contemporary age',
                'epoch.all': 'Full period',
                'epoch.medievalOption': 'Middle Ages (500-1500)',
                'epoch.modernOption': 'Modern age (1501-1789)',
                'epoch.contemporaryOption': 'Contemporary age (1790-2026)',
                'epoch.allOption': 'Full period (500-2026)',
                'buttons.kbEditor': 'KB Editor',
                'buttons.enrichment': 'KB enrichment',
                'buttons.tools': 'Guide and tools',
                'buttons.clearSelection': 'Clear click filter',
                'buttons.expand': 'Expand',
                'buttons.search': 'Search',
                'buttons.apiKey': 'API Key',
                'buttons.add': 'Add',
                'buttons.deleteCacheKey': 'Delete key',
                'buttons.clearCache': 'Clear cache',
                'buttons.exportCacheJson': 'Export cache JSON',
                'buttons.importCacheJson': 'Import cache JSON',
                'buttons.consolidateDb': 'Consolidate into database',
                'buttons.unlock': 'Unlock',
                'buttons.lock': 'Lock',
                'buttons.save': 'Save',
                'buttons.cancel': 'Cancel',
                'buttons.confirmSave': 'Confirm and save',
                'buttons.saveChanges': 'Save changes',
                'buttons.exportUpdatedJson': 'Export updated JSON',
                'stats.title': 'Statistics',
                'stats.characters': 'People',
                'stats.places': 'Places',
                'stats.events': 'Events',
                'stats.connections': 'Connections',
                'panel.charactersInPeriod': 'People in period',
                'panel.network': 'Connection network',
                'loading.selectPeriod': 'Select a period to see people...',
                'loading.noCharacters': 'No people found in this period/area',
                'network.contemporary': 'Contemporaries',
                'network.nonContemporary': 'Non-contemporaries',
                'network.infoInitial': 'Click a person to see connections through shared cities and events.',
                'status.initial': 'Click the map or a place to filter people by distance.',
                'status.languageChanged': 'Language updated.',
                'status.allPeriodActive': 'Full-period mode active: showing people from {min} to {max} without annual filtering.',
                'status.epochSelected': 'Selected period: {label} ({min}-{max}).',
                'status.clearSelection': 'Click filter cleared. You now see all people in the selected period.',
                'status.cacheKeyRequired': 'Enter at least one cache key. Available keys: {keys}',
                'status.cacheUpdated': 'Cache updated: {removed}/{total} keys removed. Cache size: {size} KB.',
                'status.cacheCleared': 'Cache cleared: {removed} keys removed. Cache size: {size} KB.',
                'status.cacheExportDone': 'Export completed: {keys} keys and {characters} aggregated people.',
                'status.cacheImportDone': 'Import completed: {restored} cache keys restored, {inserted} new people inserted ({scanned} validated).',
                'status.cacheImportFailed': 'Import failed: {message}',
                'status.consolidationReady': 'Consolidation ready: {count} people exported in database JSON.',
                'status.consolidationFailed': 'Consolidation failed: {message}',
                'status.mapClickFilter': 'Map click filter active: {lat}, {lon} within {radius} km.',
                'status.densityWarning': 'Warning: {count} people visible. To improve performance, narrow the period or use a geographic filter.',
                'status.wikidataBusy': 'Wikidata busy (429). Retrying in {seconds}s...',
                'status.seedLoaded': 'Local dataset loaded: {count} people ({source}).',
                'status.reviewCancelled': 'Cache insertion cancelled by the user.',
                'status.networkExpandMissing': 'Select a person or place to generate the network before expanding it.',
                'status.kbUpdated': 'Entry updated in KB Editor: {name}. City registry +{count} new cities.',
                'search.enterName': 'Enter a name to search.',
                'search.fromCache': 'From local cache: {count} results (Cache: {size} KB).',
                'search.runningWithTerm': 'Searching for "{term}" with DeepSeek...',
                'search.apiUnauthorized': 'DeepSeek API Key is invalid. Check your credentials.',
                'search.emptyResponse': 'Empty response from DeepSeek.',
                'search.invalidJson': 'DeepSeek returned incomplete JSON. Try again or reduce the requested result count.',
                'search.invalidFormat': 'Invalid response format.',
                'search.noValidResults': 'No valid people found. Try another query.',
                'search.error': 'Search error: {message}',
                'review.query': 'Query: {query}',
                'review.badgeExisting': 'Already present',
                'review.badgeNew': 'New',
                'review.helpExisting': 'If selected, the data will be merged with the existing entry.',
                'review.noneSelected': 'No results selected: no cache key saved.',
                'review.saved': 'Cache key saved. {newCount} new results added, {merged} duplicates merged. Cache: {size} KB.',
                'network.placeMultiple': '<strong>{place}</strong>: network of visible people in the period {year} {era}.<br>Place and event nodes included, with "{edge}" links when periods overlap.<br><small>Click a person node to switch to exploration centered on that person.</small>',
                'network.characterInfo': '<strong>{name}</strong> is connected to other people through:<br><strong>Shared cities:</strong> {cities}<br><strong>Events:</strong> {events}<br><small>Click graph nodes to explore connections</small>',
                'network.eventEmpty': '<strong style="color:#7d3c98;">Event: {event}</strong><br>No people found for this event.',
                'api.placeholderSaved': '(API Key already saved, leave blank to keep it unchanged)',
                'api.invalidKey': 'Enter a valid API Key',
                'api.configuredSuccess': 'API Key configured successfully',
                'feedback.manual.missingRequired': 'Fill in name, type, and birth place.',
                'feedback.manual.invalidYears': 'Check the years: birth and death must be valid numbers.',
                'feedback.manual.invalidCoordinates': 'Invalid coordinates. Enter a correct latitude and longitude.',
                'feedback.manual.added': 'Character added: {name}.',
                'status.manualAdded': 'New character inserted manually: {name}.',
                'feedback.kb.entryRemoved': 'Entry not found: it may have been removed.',
                'feedback.kb.protectedSave': 'Protected area: unlock before saving.',
                'feedback.kb.entryMissingSave': 'Entry not found, unable to save.',
                'feedback.kb.missingRequired': 'Fill in at least name, type, and birth place.',
                'feedback.kb.invalidYears': 'Invalid years: check birth and death.',
                'feedback.kb.invalidCoordinates': 'Invalid coordinates.',
                'feedback.kb.saved': 'Saved: {name}.',
                'feedback.kb.protectedExport': 'Protected area: unlock before exporting.',
                'feedback.kb.exportDone': 'Export completed ({count} entries).',
                'feedback.kb.invalidPassword': 'Invalid password.',
                'feedback.kb.accessGranted': 'Access granted.',
                'feedback.kb.locked': 'Editor locked.',
                'feedback.structured.invalidCount': 'Enter a valid number of people (>= 1).',
                'feedback.structured.invalidPeriod': 'Invalid period: the start year cannot exceed the end year.',
                'year.ad': 'CE',
                'drawer.utility.title': 'Guide and Cache',
                'drawer.utility.cacheTools': 'Cache tools (advanced)',
                'drawer.utility.cacheNote': 'Import/export and cache cleanup for maintenance or JSON database consolidation.',
                'drawer.utility.cityRegistry': 'City registry and coordinates',
                'drawer.utility.help': 'How DeepSeek search and character insertion work',
                'drawer.utility.help1': 'Click API Key and enter your DeepSeek API key (https://platform.deepseek.com).',
                'drawer.utility.help2': 'You can type either a single name or a free-form query, for example: max 5 people who lived in Baghdad between 900 and 1200.',
                'drawer.utility.help3': 'The LLM generates historical data and geographic coordinates.',
                'drawer.utility.help4': 'Results are saved automatically in local cache (localStorage).',
                'drawer.utility.help5': 'Duplicate searches reuse cached data, saving API credits.',
                'drawer.utility.help6': 'Before saving a new cache key, the app shows a preview and flags any duplicates already present in the database.',
                'drawer.utility.help7': 'With Export Cache JSON you can download cached results to merge them into the database JSON file.',
                'drawer.utility.help8': 'With Import Cache JSON you can reload a previous export and restore results/people.',
                'drawer.utility.help9': 'With Delete Key you can remove one or more cache keys separated by commas.',
                'drawer.utility.help10': 'With Clear Cache you remove all caches managed by the app (searches + local seed).',
                'drawer.utility.help11': 'With Consolidate into Database you download a single JSON already ready to replace/update the local database.',
                'drawer.utility.help12': 'To add people manually, use the KB Enrichment menu.',
                'drawer.utility.help13': 'Events and additional cities in the form are comma-separated: Rome, Paris, Naples.',
                'cityRegistry.status': '{count} cities registered ({verified} verified, {estimated} estimated).',
                'cityRegistry.none': 'No cities available',
                'cityRegistry.verified': 'verified',
                'cityRegistry.estimated': 'estimated',
                'aria.closeMenu': 'Close menu',
                'aria.closeEnrichment': 'Close enrichment panel',
                'aria.closeKbEditor': 'Close KB editor',
                'aria.networkLegend': 'Character color legend',
                'aria.closeExpandedNetwork': 'Close expanded network',
                'drawer.enrichment.title': 'Knowledge Base Enrichment',
                'drawer.enrichment.searchTitle': 'Online Search (DeepSeek LLM)',
                'drawer.enrichment.structuredTitle': 'Structured LLM online search',
                'drawer.enrichment.manualTitle': 'Add Character Manually',
                'drawer.enrichment.manualNote': 'Tip: use cities shared with other people to create graph connections.',
                'drawer.kb.title': 'Knowledge Base Editor (protected)',
                'drawer.kb.authTitle': 'Password access',
                'drawer.kb.authDescription': 'This area allows viewing and editing database entries.',
                'drawer.kb.note': 'Note: the password is stored locally on the client. Real security requires server-side authentication.',
                'kb.statusUnlocked': 'Status: unlocked',
                'kb.statusLocked': 'Status: locked',
                'kb.initialListStatus': '0 entries',
                'kb.protectedArea': 'Protected area',
                'kb.visibleEntries': '{visible} visible entries out of {total}',
                'kb.noEntries': 'No entries found.',
                'modal.api.title': 'DeepSeek API Setup',
                'modal.api.where': 'Where to get the key:',
                'modal.api.step1': '1. Go to https://platform.deepseek.com',
                'modal.api.step2': '2. Create an account and sign in',
                'modal.api.step3': '3. In the API section, copy your "Secret Key"',
                'modal.api.privacy': 'Privacy note: the key is saved only in your browser (localStorage), never sent to third-party servers.',
                'modal.review.title': 'Confirm LLM Results',
                'modal.review.description': 'Review the results before saving them to cache.',
                'modal.network.title': 'Connection Network - Expanded View',
                'api.configured': 'API key configured',
                'api.notConfigured': 'API key not configured',
                'review.helpNew': 'If selected, the character will be added and saved to cache.',
                'search.apiMissing': 'DeepSeek API key not configured. Click API Key.',
                'search.running': 'A search is already running. Wait for completion.',
                'search.previewReady': 'Preview ready: {count} results found. Confirm to save them to cache.',
                'map.selectedPoint': 'Selected point',
                'network.placeSingle': '<strong>{place}</strong>: 1 linked character in the period {year} {era}.<br>Automatically showing the full network of <strong>{name}</strong>.<br><small>You can click other nodes to continue exploring.</small>',
                'network.eventParticipants': '<strong style="color:#7d3c98;">Event: {event}</strong><br><span style="font-size:0.82rem;color:#475569;">{count} {participantsLabel} - click a name to explore:</span><div style="margin-top:0.5rem;max-height:160px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:6px;padding:0.2rem;">{cards}</div>',
                'network.participants.one': 'participant',
                'network.participants.many': 'participants',
                'form.cacheKey.placeholder': 'Cache keys (e.g. dante, federico or medieval_seed_characters_v2)',
                'form.search.placeholder': 'E.g. Dante Alighieri or max 5 people who lived in Baghdad between 900 and 1200',
                'form.structured.count': 'Number of people (required)',
                'form.structured.place': 'Place (optional)',
                'form.structured.startYear': 'Start period (optional)',
                'form.structured.endYear': 'End period (optional)',
                'form.structured.submit': 'Search with structured fields',
                'form.manual.name': 'Name',
                'form.manual.type': 'Type (e.g. King, Poet)',
                'form.manual.birth': 'Birth',
                'form.manual.death': 'Death',
                'form.manual.lat': 'Latitude',
                'form.manual.lon': 'Longitude',
                'form.manual.birthPlace': 'Birth place (e.g. Florence)',
                'form.manual.cities': 'Other cities separated by commas (optional)',
                'form.manual.events': 'Events separated by commas',
                'form.manual.description': 'Short description',
                'form.kb.password': 'Enter editor password',
                'form.kb.search': 'Filter by name, place or ID',
                'form.kb.id': 'ID',
                'form.kb.name': 'Name',
                'form.kb.birth': 'Birth',
                'form.kb.death': 'Death',
                'form.kb.type': 'Type',
                'form.kb.nation': 'Nation',
                'form.kb.lat': 'Latitude',
                'form.kb.lon': 'Longitude',
                'form.kb.birthPlace': 'Birth place',
                'form.kb.cities': 'Cities (comma-separated)',
                'form.kb.places': 'Places (comma-separated)',
                'form.kb.events': 'Events (comma-separated)',
                'form.kb.description': 'Description',
                'form.api.placeholder': 'Paste your DeepSeek API Key',
                'edge.visited': 'visited',
                'edge.participated': 'participated',
                'edge.presentAt': 'present in',
                'edge.contemporaryAt': 'contemporary in',
                'unknown': 'Unknown'
            },
            ru: {
                'page.title': 'History Explorer - Исторические сети и связи',
                'app.title': 'History Explorer',
                'app.subtitle': 'Исследуйте связи между персонажами, местами и событиями от Средневековья до современности (500-2026 н. э.)',
                'controls.epoch': 'Эпоха:',
                'controls.period': 'Исторический период:',
                'controls.radius': 'Радиус (км):',
                'controls.language': 'Язык:',
                'epoch.medieval': 'Средневековье',
                'epoch.modern': 'Новое время',
                'epoch.contemporary': 'Современная эпоха',
                'epoch.all': 'Весь период',
                'epoch.medievalOption': 'Средневековье (500-1500)',
                'epoch.modernOption': 'Новое время (1501-1789)',
                'epoch.contemporaryOption': 'Современная эпоха (1790-2026)',
                'epoch.allOption': 'Весь период (500-2026)',
                'buttons.kbEditor': 'Редактор БЗ',
                'buttons.enrichment': 'Пополнение БЗ',
                'buttons.tools': 'Справка и инструменты',
                'buttons.clearSelection': 'Сбросить фильтр',
                'buttons.expand': 'Развернуть',
                'buttons.search': 'Поиск',
                'buttons.apiKey': 'API Key',
                'buttons.add': 'Добавить',
                'buttons.deleteCacheKey': 'Удалить ключ',
                'buttons.clearCache': 'Очистить кэш',
                'buttons.exportCacheJson': 'Экспорт кэша в JSON',
                'buttons.importCacheJson': 'Импорт кэша из JSON',
                'buttons.consolidateDb': 'Консолидировать в базу',
                'buttons.unlock': 'Открыть',
                'buttons.lock': 'Заблокировать',
                'buttons.save': 'Сохранить',
                'buttons.cancel': 'Отмена',
                'buttons.confirmSave': 'Подтвердить и сохранить',
                'buttons.saveChanges': 'Сохранить изменения',
                'buttons.exportUpdatedJson': 'Экспортировать обновленный JSON',
                'stats.title': 'Статистика',
                'stats.characters': 'Персонажи',
                'stats.places': 'Места',
                'stats.events': 'События',
                'stats.connections': 'Связи',
                'panel.charactersInPeriod': 'Персонажи периода',
                'panel.network': 'Сеть связей',
                'loading.selectPeriod': 'Выберите период, чтобы увидеть персонажей...',
                'loading.noCharacters': 'В этом периоде/районе персонажи не найдены',
                'network.contemporary': 'Современники',
                'network.nonContemporary': 'Не современники',
                'network.infoInitial': 'Нажмите на персонажа, чтобы увидеть связи через общие города и события.',
                'status.initial': 'Нажмите на карту или место, чтобы фильтровать персонажей по расстоянию.',
                'status.languageChanged': 'Язык обновлен.',
                'status.allPeriodActive': 'Активен режим всего периода: показаны персонажи с {min} по {max} без годового фильтра.',
                'status.epochSelected': 'Выбранный период: {label} ({min}-{max}).',
                'status.clearSelection': 'Фильтр по клику сброшен. Теперь показаны все персонажи выбранного периода.',
                'status.cacheKeyRequired': 'Введите хотя бы один ключ кэша. Доступные ключи: {keys}',
                'status.cacheUpdated': 'Кэш обновлен: удалено ключей {removed}/{total}. Размер кэша: {size} KB.',
                'status.cacheCleared': 'Кэш очищен: удалено {removed} ключей. Размер кэша: {size} KB.',
                'status.cacheExportDone': 'Экспорт завершен: {keys} ключей и {characters} агрегированных персонажей.',
                'status.cacheImportDone': 'Импорт завершен: восстановлено ключей кэша {restored}, добавлено новых персонажей {inserted} (проверено {scanned}).',
                'status.cacheImportFailed': 'Ошибка импорта: {message}',
                'status.consolidationReady': 'Консолидация готова: экспортировано {count} персонажей в JSON базы данных.',
                'status.consolidationFailed': 'Ошибка консолидации: {message}',
                'status.mapClickFilter': 'Фильтр по клику на карте: {lat}, {lon} в пределах {radius} км.',
                'status.densityWarning': 'Внимание: отображается {count} персонажей. Для лучшей производительности сузьте период или используйте географический фильтр.',
                'status.wikidataBusy': 'Wikidata занята (429). Повтор через {seconds}с...',
                'status.seedLoaded': 'Локальный набор данных загружен: {count} персонажей ({source}).',
                'status.reviewCancelled': 'Добавление в кэш отменено пользователем.',
                'status.networkExpandMissing': 'Выберите персонажа или место, чтобы создать сеть перед расширением.',
                'status.kbUpdated': 'Запись обновлена в редакторе БЗ: {name}. В реестр городов добавлено +{count}.',
                'search.enterName': 'Введите имя для поиска.',
                'search.fromCache': 'Из локального кэша: {count} результатов (кэш: {size} KB).',
                'search.runningWithTerm': 'Идет поиск "{term}" через DeepSeek...',
                'search.apiUnauthorized': 'DeepSeek API Key недействителен. Проверьте учетные данные.',
                'search.emptyResponse': 'Пустой ответ от DeepSeek.',
                'search.invalidJson': 'DeepSeek вернул неполный JSON. Попробуйте снова или уменьшите число результатов.',
                'search.invalidFormat': 'Неверный формат ответа.',
                'search.noValidResults': 'Не найдено корректных персонажей. Попробуйте другой запрос.',
                'search.error': 'Ошибка поиска: {message}',
                'review.query': 'Запрос: {query}',
                'review.badgeExisting': 'Уже есть',
                'review.badgeNew': 'Новый',
                'review.helpExisting': 'Если выбрать, данные будут объединены с существующей записью.',
                'review.helpNew': 'Если выбрать, персонаж будет добавлен и сохранен в кэш.',
                'review.noneSelected': 'Результаты не выбраны: ключ кэша не сохранен.',
                'review.saved': 'Ключ кэша сохранен. Добавлено новых результатов: {newCount}, объединено дублей: {merged}. Кэш: {size} KB.',
                'network.placeMultiple': '<strong>{place}</strong>: сеть видимых персонажей в период {year} {era}.<br>Включены узлы мест и событий, со связями "{edge}" при пересечении периодов.<br><small>Нажмите на узел персонажа, чтобы перейти к исследованию вокруг него.</small>',
                'network.characterInfo': '<strong>{name}</strong> связан с другими персонажами через:<br><strong>Общие города:</strong> {cities}<br><strong>События:</strong> {events}<br><small>Нажимайте узлы графа для исследования связей</small>',
                'network.eventEmpty': '<strong style="color:#7d3c98;">Событие: {event}</strong><br>Для этого события персонажи не найдены.',
                'api.placeholderSaved': '(API Key уже сохранен, оставьте поле пустым, чтобы не менять его)',
                'api.invalidKey': 'Введите корректный API Key',
                'api.configuredSuccess': 'API Key успешно настроен',
                'feedback.manual.missingRequired': 'Заполните имя, тип и место рождения.',
                'feedback.manual.invalidYears': 'Проверьте годы: рождение и смерть должны быть корректными числами.',
                'feedback.manual.invalidCoordinates': 'Некорректные координаты. Введите правильные широту и долготу.',
                'feedback.manual.added': 'Персонаж добавлен: {name}.',
                'status.manualAdded': 'Новый персонаж добавлен вручную: {name}.',
                'feedback.kb.entryRemoved': 'Запись не найдена: возможно, она была удалена.',
                'feedback.kb.protectedSave': 'Защищенная область: перед сохранением разблокируйте.',
                'feedback.kb.entryMissingSave': 'Запись не найдена, сохранить невозможно.',
                'feedback.kb.missingRequired': 'Заполните как минимум имя, тип и место рождения.',
                'feedback.kb.invalidYears': 'Некорректные годы: проверьте рождение и смерть.',
                'feedback.kb.invalidCoordinates': 'Некорректные координаты.',
                'feedback.kb.saved': 'Сохранено: {name}.',
                'feedback.kb.protectedExport': 'Защищенная область: перед экспортом разблокируйте.',
                'feedback.kb.exportDone': 'Экспорт завершен ({count} записей).',
                'feedback.kb.invalidPassword': 'Неверный пароль.',
                'feedback.kb.accessGranted': 'Доступ разрешен.',
                'feedback.kb.locked': 'Редактор заблокирован.',
                'feedback.structured.invalidCount': 'Введите корректное число персонажей (>= 1).',
                'feedback.structured.invalidPeriod': 'Некорректный период: начальный год не может быть больше конечного.',
                'year.ad': 'н. э.',
                'drawer.utility.title': 'Справка и кэш',
                'drawer.utility.cacheTools': 'Инструменты кэша (расширенный режим)',
                'drawer.utility.cacheNote': 'Импорт, экспорт и очистка кэша для обслуживания или консолидации JSON-базы.',
                'drawer.utility.cityRegistry': 'Реестр городов и координат',
                'drawer.utility.help': 'Как работают поиск DeepSeek и добавление персонажей',
                'drawer.utility.help1': 'Нажмите API Key и введите свой ключ API DeepSeek (https://platform.deepseek.com).',
                'drawer.utility.help2': 'Можно ввести как одно имя, так и свободный запрос, например: до 5 персонажей, живших в Багдаде между 900 и 1200 годами.',
                'drawer.utility.help3': 'LLM генерирует исторические данные и географические координаты.',
                'drawer.utility.help4': 'Результаты автоматически сохраняются в локальном кэше (localStorage).',
                'drawer.utility.help5': 'Повторные запросы используют данные из кэша, экономя API-кредиты.',
                'drawer.utility.help6': 'Перед сохранением нового ключа кэша приложение показывает предпросмотр и отмечает дубликаты, уже присутствующие в базе данных.',
                'drawer.utility.help7': 'Через Экспорт кэша в JSON можно скачать результаты кэша для объединения с JSON-файлом базы данных.',
                'drawer.utility.help8': 'Через Импорт кэша из JSON можно загрузить предыдущий экспорт и восстановить результаты/персонажей.',
                'drawer.utility.help9': 'Через Удалить ключ можно удалить один или несколько ключей кэша, разделенных запятыми.',
                'drawer.utility.help10': 'Через Очистить кэш удаляются все кэши, которыми управляет приложение (поиски + локальный seed).',
                'drawer.utility.help11': 'Через Консолидировать в базу скачивается единый JSON, уже готовый для замены или обновления локальной базы.',
                'drawer.utility.help12': 'Чтобы добавить персонажей вручную, используйте меню пополнения базы знаний.',
                'drawer.utility.help13': 'События и другие города в форме разделяются запятыми: Рим, Париж, Неаполь.',
                'cityRegistry.status': 'Зарегистрировано городов: {count} (проверено: {verified}, оценочно: {estimated}).',
                'cityRegistry.none': 'Города недоступны',
                'cityRegistry.verified': 'проверено',
                'cityRegistry.estimated': 'оценочно',
                'aria.closeMenu': 'Закрыть меню',
                'aria.closeEnrichment': 'Закрыть панель пополнения',
                'aria.closeKbEditor': 'Закрыть редактор БЗ',
                'aria.networkLegend': 'Легенда цветов персонажей',
                'aria.closeExpandedNetwork': 'Закрыть расширенную сеть',
                'drawer.enrichment.title': 'Пополнение базы знаний',
                'drawer.enrichment.searchTitle': 'Онлайн-поиск (DeepSeek LLM)',
                'drawer.enrichment.structuredTitle': 'Структурированный онлайн-поиск через LLM',
                'drawer.enrichment.manualTitle': 'Добавить персонажа вручную',
                'drawer.enrichment.manualNote': 'Совет: используйте общие города, чтобы увидеть связи на графе.',
                'drawer.kb.title': 'Редактор базы знаний (защищено)',
                'drawer.kb.authTitle': 'Доступ по паролю',
                'drawer.kb.authDescription': 'Этот раздел позволяет просматривать и редактировать записи базы данных.',
                'drawer.kb.note': 'Примечание: пароль хранится локально на клиенте. Для реальной безопасности нужна серверная аутентификация.',
                'kb.statusUnlocked': 'Статус: открыт',
                'kb.statusLocked': 'Статус: заблокирован',
                'kb.initialListStatus': '0 записей',
                'kb.protectedArea': 'Защищенная область',
                'kb.visibleEntries': 'Показано записей: {visible} из {total}',
                'kb.noEntries': 'Записи не найдены.',
                'modal.api.title': 'Настройка DeepSeek API',
                'modal.api.where': 'Где получить ключ:',
                'modal.api.step1': '1. Перейдите на https://platform.deepseek.com',
                'modal.api.step2': '2. Создайте учетную запись и войдите',
                'modal.api.step3': '3. В разделе API скопируйте свой "Secret Key"',
                'modal.api.privacy': 'Примечание о конфиденциальности: ключ хранится только в вашем браузере (localStorage) и не отправляется на сторонние серверы.',
                'modal.review.title': 'Подтверждение результатов LLM',
                'modal.review.description': 'Проверьте результаты перед сохранением в кэш.',
                'modal.network.title': 'Сеть связей - расширенный вид',
                'api.configured': 'API key настроен',
                'api.notConfigured': 'API key не настроен',
                'review.summary': 'Ключ кэша: <strong>{cacheKey}</strong><br>Найдено результатов: {results}, новых: {newCount}, уже есть в базе/приложении: {duplicateCount}.<br>Сейчас выбрано: <strong>{selected}</strong> (новых: {selectedNew}, дублей для слияния: {selectedDuplicates}).',
                'search.apiMissing': 'API key DeepSeek не настроен. Нажмите API Key.',
                'search.previewReady': 'Предпросмотр готов: найдено результатов {count}. Подтвердите сохранение в кэш.',
                'map.selectedPoint': 'Выбранная точка',
                'network.placeSingle': '<strong>{place}</strong>: 1 связанный персонаж в период {year} {era}.<br>Автоматически показана полная сеть <strong>{name}</strong>.<br><small>Вы можете нажимать другие узлы для продолжения исследования.</small>',
                'network.eventParticipants': '<strong style="color:#7d3c98;">Событие: {event}</strong><br><span style="font-size:0.82rem;color:#475569;">{count} {participantsLabel} - нажмите имя для исследования:</span><div style="margin-top:0.5rem;max-height:160px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:6px;padding:0.2rem;">{cards}</div>',
                'network.participants.one': 'участник',
                'network.participants.many': 'участников',
                'form.cacheKey.placeholder': 'Ключи кэша (например: dante, federico или medieval_seed_characters_v2)',
                'form.search.placeholder': 'Например: Данте Алигьери или до 5 персонажей, живших в Багдаде между 900 и 1200 годами',
                'form.structured.count': 'Количество персонажей (обязательно)',
                'form.structured.place': 'Место (необязательно)',
                'form.structured.startYear': 'Начало периода (необязательно)',
                'form.structured.endYear': 'Конец периода (необязательно)',
                'form.structured.submit': 'Искать по структурированным полям',
                'form.manual.name': 'Имя',
                'form.manual.type': 'Тип (например, король, поэт)',
                'form.manual.birth': 'Рождение',
                'form.manual.death': 'Смерть',
                'form.manual.lat': 'Широта',
                'form.manual.lon': 'Долгота',
                'form.manual.birthPlace': 'Место рождения (например, Флоренция)',
                'form.manual.cities': 'Другие города через запятую (необязательно)',
                'form.manual.events': 'События через запятую',
                'form.manual.description': 'Краткое описание',
                'form.kb.password': 'Введите пароль редактора',
                'form.kb.search': 'Фильтр по имени, месту или ID',
                'form.kb.id': 'ID',
                'form.kb.name': 'Имя',
                'form.kb.birth': 'Рождение',
                'form.kb.death': 'Смерть',
                'form.kb.type': 'Тип',
                'form.kb.nation': 'Страна',
                'form.kb.lat': 'Широта',
                'form.kb.lon': 'Долгота',
                'form.kb.birthPlace': 'Место рождения',
                'form.kb.cities': 'Города (через запятую)',
                'form.kb.places': 'Места (через запятую)',
                'form.kb.events': 'События (через запятую)',
                'form.kb.description': 'Описание',
                'form.api.placeholder': 'Вставьте ваш DeepSeek API Key',
                'edge.visited': 'посетил',
                'edge.participated': 'участвовал',
                'edge.presentAt': 'присутствовал в',
                'edge.contemporaryAt': 'современник в',
                'unknown': 'Неизвестно'
            }
        };

        let currentLocale = SUPPORTED_LANGUAGES.includes(localStorage.getItem('app_locale'))
            ? localStorage.getItem('app_locale')
            : DEFAULT_LANGUAGE;
        const kbV2Places = new Map();
        const kbV2Events = new Map();

        function t(key, params = {}) {
            const template = UI_TRANSLATIONS[currentLocale]?.[key]
                || UI_TRANSLATIONS[DEFAULT_LANGUAGE]?.[key]
                || key;
            return Object.entries(params).reduce(
                (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
                template
            );
        }

        function applyTranslations() {
            document.documentElement.lang = currentLocale;
            document.title = t('page.title');
            document.querySelectorAll('[data-i18n]').forEach((node) => {
                node.textContent = t(node.dataset.i18n);
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
                node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder));
            });
            document.querySelectorAll('[data-i18n-aria-label]').forEach((node) => {
                node.setAttribute('aria-label', t(node.dataset.i18nAriaLabel));
            });
            if (languageSelect) languageSelect.value = currentLocale;
            configureYearSliderForEpoch();
        }

        function getLabel(entity, field = 'name', locale = currentLocale) {
            if (!entity || typeof entity !== 'object') return '';
            return String(
                entity.labels?.[locale]?.[field]
                || entity.labels?.[DEFAULT_LANGUAGE]?.[field]
                || entity[field]
                || ''
            ).trim();
        }

        function getCharacterName(char) {
            return getLabel(char, 'name') || String(char?.name || char?.sourceId || char?.id || '').trim();
        }

        function getCharacterType(char) {
            return getLabel(char, 'type') || String(char?.type || t('unknown')).trim();
        }

        function getCharacterDescription(char) {
            return getLabel(char, 'description') || String(char?.description || '').trim();
        }

        function getCharacterNation(char) {
            return getLabel(char, 'nation') || String(char?.nation || '').trim();
        }

        function slugifyId(prefix, value) {
            const base = String(value || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '_')
                .replace(/^_+|_+$/g, '')
                .slice(0, 80);
            return `${prefix}_${base || Date.now()}`;
        }

        function isValidKbId(value) {
            return typeof value === 'string' && /^[a-z0-9_]+$/.test(value);
        }

        function normalizeLabels(rawLabels, fields) {
            if (!rawLabels || typeof rawLabels !== 'object') return null;
            const labels = {};
            SUPPORTED_LANGUAGES.forEach((lang) => {
                const src = rawLabels[lang];
                if (!src || typeof src !== 'object') return;
                labels[lang] = {};
                fields.forEach((field) => {
                    const value = typeof src[field] === 'string' ? src[field].trim() : '';
                    if (value) labels[lang][field] = value.slice(0, field === 'description' ? 900 : 140);
                });
            });
            if (!labels[DEFAULT_LANGUAGE]?.name) return null;
            SUPPORTED_LANGUAGES.forEach((lang) => {
                if (!labels[lang]) labels[lang] = { ...labels[DEFAULT_LANGUAGE] };
                fields.forEach((field) => {
                    if (!labels[lang][field] && labels[DEFAULT_LANGUAGE][field]) {
                        labels[lang][field] = labels[DEFAULT_LANGUAGE][field];
                    }
                });
            });
            return labels;
        }

        function normalizePlaceV2(raw) {
            if (!raw || typeof raw !== 'object') return null;
            const labels = normalizeLabels(raw.labels, ['name']);
            const lat = Number.parseFloat(raw.lat);
            const lon = Number.parseFloat(raw.lon);
            const id = isValidKbId(raw.id) ? raw.id : slugifyId('place', labels?.it?.name || raw.name);
            if (!labels || !hasValidCoordinates(lat, lon)) return null;
            return {
                id,
                lat,
                lon,
                type: typeof raw.type === 'string' && raw.type.trim() ? raw.type.trim() : 'place',
                labels,
                source: typeof raw.source === 'string' ? raw.source : 'deepseek_llm'
            };
        }

        function normalizeEventV2(raw, knownPlaceIds = new Set()) {
            if (!raw || typeof raw !== 'object') return null;
            const labels = normalizeLabels(raw.labels, ['name', 'description']);
            const year = Number.parseInt(raw.year, 10);
            const id = isValidKbId(raw.id) ? raw.id : slugifyId('event', labels?.it?.name || raw.name);
            const placeId = isValidKbId(raw.placeId) && knownPlaceIds.has(raw.placeId) ? raw.placeId : '';
            if (!labels || Number.isNaN(year) || year < HISTORICAL_BOUNDS.min || year > HISTORICAL_BOUNDS.max) return null;
            return {
                id,
                year,
                placeId,
                labels,
                source: typeof raw.source === 'string' ? raw.source : 'deepseek_llm'
            };
        }

        function normalizeCharacterV2(raw, knownPlaceIds = new Set(), knownEventIds = new Set(), index = 0) {
            if (!raw || typeof raw !== 'object') return null;
            const labels = normalizeLabels(raw.labels, ['name', 'type', 'description', 'nation']);
            const birth = Number.parseInt(raw.birth, 10);
            const death = Number.parseInt(raw.death, 10);
            const id = isValidKbId(raw.id) ? raw.id : slugifyId('char', `${labels?.it?.name || raw.name}_${birth || index}`);
            if (!labels || Number.isNaN(birth) || Number.isNaN(death) || birth > death) return null;
            if (birth < HISTORICAL_BOUNDS.min || death > HISTORICAL_BOUNDS.max) return null;

            const placeIds = Array.isArray(raw.placeIds)
                ? raw.placeIds.filter(idValue => isValidKbId(idValue) && knownPlaceIds.has(idValue)).slice(0, 20)
                : [];
            const birthPlaceId = isValidKbId(raw.birthPlaceId) && knownPlaceIds.has(raw.birthPlaceId) ? raw.birthPlaceId : (placeIds[0] || '');
            const mainPlaceId = isValidKbId(raw.mainPlaceId) && knownPlaceIds.has(raw.mainPlaceId) ? raw.mainPlaceId : (birthPlaceId || placeIds[0] || '');
            const eventIds = Array.isArray(raw.eventIds)
                ? raw.eventIds.filter(idValue => isValidKbId(idValue) && knownEventIds.has(idValue)).slice(0, 20)
                : [];
            const mainPlace = kbV2Places.get(mainPlaceId) || kbV2Places.get(birthPlaceId) || null;
            if (!mainPlace) return null;

            return {
                id,
                sourceId: id,
                birth,
                death,
                birthPlaceId,
                mainPlaceId,
                placeIds: dedupeCaseInsensitive([birthPlaceId, mainPlaceId, ...placeIds]).filter(Boolean),
                eventIds,
                labels,
                lat: mainPlace.lat,
                lon: mainPlace.lon,
                source: typeof raw.source === 'string' ? raw.source : 'deepseek_llm'
            };
        }

        function upsertPlaceV2(place) {
            if (!place?.id) return;
            const existing = kbV2Places.get(place.id);
            kbV2Places.set(place.id, existing ? { ...existing, ...place, labels: mergeLabels(existing.labels, place.labels) } : place);
            upsertCityRegistryEntry(getLabel(place, 'name', DEFAULT_LANGUAGE), place.lat, place.lon, {
                estimated: false,
                source: place.source || 'kb-v2-place',
                labels: place.labels
            });
        }

        function upsertEventV2(event) {
            if (!event?.id) return;
            const existing = kbV2Events.get(event.id);
            kbV2Events.set(event.id, existing ? { ...existing, ...event, labels: mergeLabels(existing.labels, event.labels) } : event);
        }

        function ensurePlaceIdForLabel(placeName, fallbackLat, fallbackLon, source = 'kb-editor-manual') {
            const normalizedName = String(placeName || '').trim();
            if (!normalizedName) return '';

            const existing = findKbPlaceByCityName(normalizedName);
            if (existing?.id) return existing.id;

            const registryCoords = getCityCoordinates(normalizedName);
            const lat = hasValidCoordinates(registryCoords?.lat, registryCoords?.lon)
                ? Number.parseFloat(registryCoords.lat)
                : Number.parseFloat(fallbackLat);
            const lon = hasValidCoordinates(registryCoords?.lat, registryCoords?.lon)
                ? Number.parseFloat(registryCoords.lon)
                : Number.parseFloat(fallbackLon);

            if (!hasValidCoordinates(lat, lon)) return '';

            const labels = inferCityLabels(normalizedName);
            let id = slugifyId('place', normalizedName);
            let attempt = 1;
            while (kbV2Places.has(id)) {
                const sameName = toCityKey(getLabel(kbV2Places.get(id), 'name', DEFAULT_LANGUAGE)) === toCityKey(normalizedName);
                if (sameName) break;
                id = `${slugifyId('place', normalizedName)}_${attempt++}`;
            }

            const place = normalizePlaceV2({
                id,
                lat,
                lon,
                type: 'city',
                labels,
                source
            });

            if (!place) return '';
            upsertPlaceV2(place);
            return place.id;
        }

        function mergeLabels(base = {}, incoming = {}) {
            const labels = JSON.parse(JSON.stringify(base || {}));
            SUPPORTED_LANGUAGES.forEach((lang) => {
                labels[lang] = { ...(labels[lang] || {}), ...(incoming?.[lang] || {}) };
            });
            return labels;
        }

        function normalizeKbV2Payload(payload) {
            const source = Array.isArray(payload) ? { characters: payload } : (payload || {});
            const places = Array.isArray(source.places) ? source.places.map(normalizePlaceV2).filter(Boolean) : [];
            places.forEach(upsertPlaceV2);
            const placeIds = new Set(kbV2Places.keys());
            const events = Array.isArray(source.events) ? source.events.map(item => normalizeEventV2(item, placeIds)).filter(Boolean) : [];
            events.forEach(upsertEventV2);
            const eventIds = new Set(kbV2Events.keys());
            const characters = Array.isArray(source.characters)
                ? source.characters.map((item, index) => normalizeCharacterV2(item, placeIds, eventIds, index)).filter(Boolean)
                : [];
            return { places, events, characters };
        }

        function getCharactersFromCachePayload(payload) {
            if (Array.isArray(payload)) return payload;
            if (payload && typeof payload === 'object') {
                return normalizeKbV2Payload(payload).characters;
            }
            return [];
        }

        function getCurrentEpoch() {
            return HISTORICAL_EPOCHS[selectedEpochKey] || HISTORICAL_EPOCHS.medieval;
        }

        function inferEpochByYear(year) {
            const numericYear = Number.parseInt(year, 10);
            if (!Number.isFinite(numericYear)) return 'medieval';
            if (numericYear <= HISTORICAL_EPOCHS.medieval.max) return 'medieval';
            if (numericYear <= HISTORICAL_EPOCHS.moderna.max) return 'moderna';
            return 'contemporary';
        }

        function updateYearDisplay() {
            if (selectedEpochKey === 'all') {
                yearDisplay.textContent = `${HISTORICAL_BOUNDS.min}-${HISTORICAL_BOUNDS.max}`;
                return;
            }
            yearDisplay.textContent = `${currentYear} ${t('year.ad')}`;
        }

        function configureYearSliderForEpoch() {
            const epoch = getCurrentEpoch();
            yearSlider.min = String(epoch.min);
            yearSlider.max = String(epoch.max);
            yearSlider.step = String(epoch.step);

            if (selectedEpochKey === 'all') {
                yearSlider.disabled = true;
                yearDisplay.textContent = `${HISTORICAL_BOUNDS.min}-${HISTORICAL_BOUNDS.max}`;
                epochBadge.textContent = t(`epoch.${selectedEpochKey === 'moderna' ? 'modern' : selectedEpochKey}`);
                return;
            }

            yearSlider.disabled = false;
            currentYear = Math.max(epoch.min, Math.min(epoch.max, currentYear));
            yearSlider.value = String(currentYear);
            updateYearDisplay();
            const labelKey = selectedEpochKey === 'moderna' ? 'modern' : selectedEpochKey;
            epochBadge.textContent = `${t(`epoch.${labelKey}`)} | ${epoch.step}`;
        }

        function dedupeCaseInsensitive(values) {
            const out = [];
            const seen = new Set();
            values.forEach((value) => {
                const normalized = String(value || '').trim();
                if (!normalized) return;
                const key = normalized.toLowerCase();
                if (seen.has(key)) return;
                seen.add(key);
                out.push(normalized);
            });
            return out;
        }

        function normalizeCityName(value) {
            const normalized = String(value || '').trim();
            if (!normalized) return '';
            return normalized;
        }

        function toCityKey(value) {
            const normalized = normalizeCityName(value);
            if (!normalized) return '';
            return normalized
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/\s+/g, ' ')
                .trim();
        }

        function getSeedPlaceLabelEntries(place) {
            if (!place || typeof place !== 'object') return [];
            const labels = [];
            if (typeof place.name === 'string' && place.name.trim()) labels.push(place.name.trim());
            SUPPORTED_LANGUAGES.forEach((lang) => {
                const localized = String(place?.labels?.[lang]?.name || '').trim();
                if (localized) labels.push(localized);
            });
            return dedupeCaseInsensitive(labels);
        }

        function findSeedPlaceByCityName(cityName) {
            const key = toCityKey(cityName);
            if (!key) return null;
            return medievalData.places.find((place) => getSeedPlaceLabelEntries(place).some(label => toCityKey(label) === key)) || null;
        }

        function findKbPlaceByCityName(cityName) {
            const key = toCityKey(cityName);
            if (!key) return null;
            for (const place of kbV2Places.values()) {
                const labels = [
                    String(place?.name || '').trim(),
                    ...SUPPORTED_LANGUAGES.map(lang => String(place?.labels?.[lang]?.name || '').trim())
                ].filter(Boolean);
                if (labels.some(label => toCityKey(label) === key)) {
                    return place;
                }
            }
            return null;
        }

        function mergeCityLabelSets(baseLabels = {}, incomingLabels = {}) {
            const merged = mergeLabels(baseLabels || {}, incomingLabels || {});
            return SUPPORTED_LANGUAGES.some(lang => merged?.[lang]?.name) ? merged : {};
        }

        function inferCityLabels(name) {
            const seedPlace = findSeedPlaceByCityName(name);
            if (seedPlace?.labels) return seedPlace.labels;
            const kbPlace = findKbPlaceByCityName(name);
            if (kbPlace?.labels) return kbPlace.labels;
            return {
                [DEFAULT_LANGUAGE]: { name: normalizeCityName(name) }
            };
        }

        function resolveCityRegistryKey(name, lat, lon) {
            const normalizedName = normalizeCityName(name);
            const nameKey = toCityKey(normalizedName);
            if (!nameKey) return '';

            const seedPlace = findSeedPlaceByCityName(normalizedName);
            if (seedPlace?.id) return `place:${seedPlace.id}`;

            const kbPlace = findKbPlaceByCityName(normalizedName);
            if (kbPlace?.id) return `place:${kbPlace.id}`;

            if (hasValidCoordinates(lat, lon)) {
                for (const [existingKey, entry] of medievalData.cityRegistry.entries()) {
                    if (!hasValidCoordinates(entry.lat, entry.lon)) continue;
                    const closeLat = Math.abs(entry.lat - lat) <= 0.0001;
                    const closeLon = Math.abs(entry.lon - lon) <= 0.0001;
                    if (closeLat && closeLon) return existingKey;
                }
            }

            return `name:${nameKey}`;
        }

        function getCityDisplayName(entry, locale = currentLocale) {
            if (!entry || typeof entry !== 'object') return '';
            return String(
                entry.labels?.[locale]?.name
                || entry.labels?.[DEFAULT_LANGUAGE]?.name
                || entry.name
                || ''
            ).trim();
        }

        function resolveCityReference(value, locale = currentLocale) {
            const normalized = normalizeCityName(value);
            if (!normalized) return null;

            const seedPlace = findSeedPlaceByCityName(normalized);
            if (seedPlace) {
                return {
                    key: `place:${seedPlace.id}`,
                    label: getLabel(seedPlace, 'name', locale) || normalized
                };
            }

            const kbPlace = findKbPlaceByCityName(normalized);
            if (kbPlace) {
                return {
                    key: `place:${kbPlace.id}`,
                    label: getLabel(kbPlace, 'name', locale) || normalized
                };
            }

            const registryKey = resolveCityRegistryKey(normalized, Number.NaN, Number.NaN);
            if (registryKey) {
                const entry = medievalData.cityRegistry.get(registryKey);
                return {
                    key: registryKey,
                    label: entry ? (getCityDisplayName(entry, locale) || normalized) : normalized
                };
            }

            const key = toCityKey(normalized);
            if (!key) return null;
            return { key: `name:${key}`, label: normalized };
        }

        function dedupeCityReferences(values, locale = currentLocale) {
            const out = [];
            const seen = new Set();

            (Array.isArray(values) ? values : []).forEach((value) => {
                const reference = resolveCityReference(value, locale);
                if (!reference || !reference.label || seen.has(reference.key)) return;
                seen.add(reference.key);
                out.push(reference.label);
            });

            return out;
        }

        function hasValidCoordinates(lat, lon) {
            return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
        }

        function normalizeCityCoordinatesField(rawValue) {
            if (!Array.isArray(rawValue)) return [];

            const entries = [];
            const seen = new Set();

            rawValue.forEach((item) => {
                if (!item || typeof item !== 'object') return;

                const name = normalizeCityName(item.name || item.city || item.label || '');
                const lat = Number.parseFloat(item.lat);
                const lon = Number.parseFloat(item.lon);

                if (!name || !hasValidCoordinates(lat, lon)) return;

                const key = toCityKey(name);
                if (!key || seen.has(key)) return;

                seen.add(key);
                entries.push({
                    name,
                    lat,
                    lon
                });
            });

            return entries;
        }

        function mergeCityCoordinates(baseCoords, incomingCoords) {
            const mergedByKey = new Map();

            normalizeCityCoordinatesField(baseCoords).forEach((entry) => {
                const key = toCityKey(entry.name);
                if (!key) return;
                mergedByKey.set(key, entry);
            });

            normalizeCityCoordinatesField(incomingCoords).forEach((entry) => {
                const key = toCityKey(entry.name);
                if (!key) return;
                mergedByKey.set(key, entry);
            });

            return Array.from(mergedByKey.values());
        }

        function upsertCityRegistryEntry(name, lat, lon, options = {}) {
            const normalizedName = normalizeCityName(name);
            const parsedLat = Number.parseFloat(lat);
            const parsedLon = Number.parseFloat(lon);
            const key = resolveCityRegistryKey(normalizedName, parsedLat, parsedLon);
            if (!key || !hasValidCoordinates(parsedLat, parsedLon)) return false;

            const overwrite = options.overwrite === true;
            const estimated = options.estimated === true;
            const source = typeof options.source === 'string' && options.source.trim() ? options.source.trim() : 'unknown';
            const inferredLabels = inferCityLabels(normalizedName);
            const explicitLabels = options.labels && typeof options.labels === 'object' ? options.labels : {};
            const existing = medievalData.cityRegistry.get(key);

            if (!overwrite && existing) {
                // Promuovi una coordinata stimata a verificata quando disponibile.
                if (existing.estimated === true && estimated === false) {
                    medievalData.cityRegistry.set(key, {
                        ...existing,
                        name: normalizedName,
                        lat: parsedLat,
                        lon: parsedLon,
                        estimated,
                        source,
                        labels: mergeCityLabelSets(existing.labels, mergeCityLabelSets(inferredLabels, explicitLabels))
                    });
                    return true;
                }

                medievalData.cityRegistry.set(key, {
                    ...existing,
                    labels: mergeCityLabelSets(existing.labels, mergeCityLabelSets(inferredLabels, explicitLabels))
                });
                return false;
            }

            medievalData.cityRegistry.set(key, {
                name: normalizedName,
                lat: parsedLat,
                lon: parsedLon,
                estimated,
                source,
                labels: mergeCityLabelSets(inferredLabels, explicitLabels)
            });
            return true;
        }

        function getCityCoordinates(cityName) {
            const key = resolveCityRegistryKey(cityName, Number.NaN, Number.NaN);
            if (!key) return null;
            return medievalData.cityRegistry.get(key) || null;
        }

        function getCityRegistryEntries() {
            return Array.from(medievalData.cityRegistry.values())
                .sort((left, right) => getCityDisplayName(left).localeCompare(getCityDisplayName(right), currentLocale, { sensitivity: 'base' }));
        }

        function registerCharacterCities(char) {
            if (!char || typeof char !== 'object') return 0;

            const lat = Number.parseFloat(char.lat);
            const lon = Number.parseFloat(char.lon);
            if (!hasValidCoordinates(lat, lon)) return 0;

            const birthPlace = getCharacterBirthPlace(char);
            const birthPlaceKey = toCityKey(birthPlace);
            const explicitCityCoordinates = mergeCityCoordinates(
                char.city_coordinates,
                char.city_coords || char.cities_with_coords
            );
            const verifiedCityKeys = new Set();

            let inserted = 0;

            explicitCityCoordinates.forEach((entry) => {
                const cityKey = toCityKey(entry.name);
                if (cityKey) verifiedCityKeys.add(cityKey);
                if (upsertCityRegistryEntry(entry.name, entry.lat, entry.lon, {
                    estimated: false,
                    source: 'character-city-coords'
                })) {
                    inserted++;
                }
            });

            const candidates = dedupeCaseInsensitive([
                birthPlace,
                ...(Array.isArray(char.cities) ? char.cities : [])
            ]);

            candidates.forEach((cityName) => {
                const cityKey = toCityKey(cityName);
                const isBirthPlace = cityKey && cityKey === birthPlaceKey;
                const hasExplicitCoords = cityKey && verifiedCityKeys.has(cityKey);
                if (upsertCityRegistryEntry(cityName, lat, lon, {
                    estimated: !(isBirthPlace || hasExplicitCoords),
                    source: isBirthPlace ? 'birth-place' : (hasExplicitCoords ? 'character-city-coords' : 'character-proxy')
                })) {
                    inserted++;
                }
            });
            return inserted;
        }

        function initializeCityRegistry(cityRegistryPayload = []) {
            medievalData.cityRegistry.clear();

            medievalData.places.forEach((place) => {
                upsertCityRegistryEntry(place.name, place.lat, place.lon, {
                    overwrite: true,
                    estimated: false,
                    source: 'seed-place',
                    labels: place.labels
                });
            });

            // Reinserisci tutti i luoghi v2 (cancellati dal clear sopra)
            kbV2Places.forEach((place) => {
                upsertCityRegistryEntry(getLabel(place, 'name', DEFAULT_LANGUAGE), place.lat, place.lon, {
                    estimated: false,
                    source: place.source || 'kb-v2-place',
                    labels: place.labels
                });
            });

            if (Array.isArray(cityRegistryPayload)) {
                cityRegistryPayload.forEach((entry) => {
                    if (!entry || typeof entry !== 'object') return;
                    upsertCityRegistryEntry(entry.name, Number.parseFloat(entry.lat), Number.parseFloat(entry.lon), {
                        estimated: entry.estimated === true,
                        source: typeof entry.source === 'string' ? entry.source : 'seed-registry'
                    });
                });
            }

            [...medievalData.characters, ...remoteCharacters].forEach((char) => {
                registerCharacterCities(char);
            });

            renderCityRegistryList();
        }

        function renderCityRegistryList() {
            if (!cityRegistryStatus || !cityRegistryList) return;

            const entries = getCityRegistryEntries();
            const estimatedCount = entries.filter(entry => entry.estimated === true).length;
            const verifiedCount = entries.length - estimatedCount;
            cityRegistryStatus.textContent = t('cityRegistry.status', {
                count: entries.length,
                verified: verifiedCount,
                estimated: estimatedCount
            });

            if (entries.length === 0) {
                cityRegistryList.innerHTML = `<div class="city-registry-row"><span class="city-registry-name">${t('cityRegistry.none')}</span><span class="city-registry-coords">-</span></div>`;
                return;
            }

            cityRegistryList.innerHTML = '';
            const fragment = document.createDocumentFragment();

            entries.forEach((entry) => {
                const row = document.createElement('div');
                row.className = 'city-registry-row';

                const nameEl = document.createElement('span');
                nameEl.className = 'city-registry-name';
                nameEl.textContent = getCityDisplayName(entry);

                const badgeEl = document.createElement('span');
                badgeEl.className = `city-registry-badge ${entry.estimated === true ? 'estimated' : 'verified'}`;
                badgeEl.textContent = entry.estimated === true ? t('cityRegistry.estimated') : t('cityRegistry.verified');
                nameEl.appendChild(badgeEl);

                const coordsEl = document.createElement('span');
                coordsEl.className = 'city-registry-coords';
                coordsEl.textContent = `${entry.lat.toFixed(4)}, ${entry.lon.toFixed(4)}`;

                row.appendChild(nameEl);
                row.appendChild(coordsEl);
                fragment.appendChild(row);
            });

            cityRegistryList.appendChild(fragment);
        }

        function isLikelyCityCandidate(value) {
            if (typeof value !== 'string') return false;
            const text = value.trim();
            if (!text || text.length < 2 || text.length > 40) return false;
            if (/\d/.test(text)) return false;
            if (/^[\p{Ll}]/u.test(text)) return false;

            const banned = [
                'fondata', 'capitale', 'controllata', 'luogo', 'regione', 'attuale',
                'processo', 'concilio', 'serbatoio', 'sala', 'centro', 'dove', 'include',
                'storica', 'principato', 'palazzo', 'castello', 'basilica', 'cattedrale',
                'abbazia', 'convento', 'universita', 'tempio', 'moschea',
                'chiesa', 'monastero', 'biblioteca', 'torre', 'ponte', 'fortezza',
                'campo', 'battaglia', 'isola'
            ];

            const lower = text.toLowerCase();
            return !banned.some(token => lower.includes(token));
        }

        function getCharacterBirthPlace(char) {
            if (!char || typeof char !== 'object') return t('unknown');

            if (char.birthPlaceId && kbV2Places.has(char.birthPlaceId)) {
                return getLabel(kbV2Places.get(char.birthPlaceId), 'name') || t('unknown');
            }

            const localizedBirthPlace = String(char?.localized?.[currentLocale]?.birth_place || '').trim();
            if (localizedBirthPlace) return localizedBirthPlace;

            const direct = typeof char.birth_place === 'string' ? char.birth_place.trim() : '';
            if (direct) return direct;

            const camel = typeof char.birthPlace === 'string' ? char.birthPlace.trim() : '';
            if (camel) return camel;

            if (typeof char.location === 'string' && char.location.trim()) {
                return char.location.trim();
            }

            const cities = getCharacterCities(char);
            if (cities.length > 0) return cities[0];

            if (Array.isArray(char.places) && char.places.length > 0) {
                const firstPlace = String(char.places[0] || '').trim();
                if (firstPlace) return firstPlace;
            }

            return t('unknown');
        }

        function getCharacterPlaces(char) {
            const fromPlaceIds = Array.isArray(char?.placeIds) && char.placeIds.length > 0
                ? char.placeIds
                    .map(placeId => kbV2Places.get(placeId))
                    .filter(Boolean)
                    .map(place => getLabel(place, 'name'))
                    .filter(Boolean)
                : [];

            const localizedPlaces = Array.isArray(char?.localized?.[currentLocale]?.places)
                ? char.localized[currentLocale].places
                : [];

            const manualPlaces = Array.isArray(char?.places)
                ? (localizedPlaces.length > 0 ? localizedPlaces : char.places)
                    .map(item => String(item || '').trim())
                    .filter(Boolean)
                : [];

            return dedupeCaseInsensitive([...fromPlaceIds, ...manualPlaces]);
        }

        function getCharacterEventEntries(char) {
            const entries = [];
            const seen = new Set();

            if (Array.isArray(char?.eventIds) && char.eventIds.length > 0) {
                char.eventIds.forEach((eventId) => {
                    const normalizedId = String(eventId || '').trim();
                    if (!normalizedId || seen.has(`id:${normalizedId}`)) return;

                    const event = kbV2Events.get(normalizedId);
                    const label = event ? getLabel(event, 'name') : normalizedId;
                    if (!label) return;

                    entries.push({ key: normalizedId, label });
                    seen.add(`id:${normalizedId}`);
                });
                return entries;
            }

            if (Array.isArray(char?.events)) {
                const localizedEvents = Array.isArray(char?.localized?.[currentLocale]?.events)
                    ? char.localized[currentLocale].events
                    : char.events;

                localizedEvents.forEach((eventName) => {
                    const label = String(eventName || '').trim();
                    if (!label) return;

                    const key = `legacy:${label.toLowerCase()}`;
                    if (seen.has(key)) return;

                    entries.push({ key, label });
                    seen.add(key);
                });
            }

            return entries;
        }

        function getCharacterEvents(char) {
            return getCharacterEventEntries(char).map(entry => entry.label);
        }

        function getKnownCitiesUniverse() {
            const seedCities = medievalData.places.map(place => place.name);
            const birthCities = [...medievalData.characters, ...remoteCharacters]
                .map(char => getCharacterBirthPlace(char))
                .filter(Boolean);
            const registryCities = getCityRegistryEntries().map(entry => entry.name);
            return dedupeCaseInsensitive([...seedCities, ...birthCities, ...registryCities]);
        }

        function extractCitiesFromBirthPlaceAndPlaces(birthPlace, places, knownCities = []) {
            const candidates = [];
            if (typeof birthPlace === 'string' && birthPlace.trim()) {
                const locMain = birthPlace.trim().split(',')[0].trim();
                if (isLikelyCityCandidate(locMain)) {
                    candidates.push(locMain);
                }

                const locMatches = [...birthPlace.matchAll(/\(([^()]+)\)/g)]
                    .map((m) => m[1].trim())
                    .filter((item) => isLikelyCityCandidate(item) && item.split(/\s+/).length <= 2);
                candidates.push(...locMatches);
            }

            if (Array.isArray(places)) {
                places.forEach((place) => {
                    if (typeof place !== 'string' || !place.trim()) return;
                    const value = place.trim();
                    const matches = [...value.matchAll(/\(([^()]+)\)/g)].map((m) => m[1].trim()).filter(Boolean);
                    if (matches.length > 0) {
                        candidates.push(...matches.filter((item) => isLikelyCityCandidate(item) && item.split(/\s+/).length <= 2));
                        return;
                    }

                    const matchedKnown = knownCities.filter(city => {
                        const escaped = city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        const regex = new RegExp(`(^|[^\\p{L}])${escaped}([^\\p{L}]|$)`, 'iu');
                        return regex.test(value);
                    });
                    if (matchedKnown.length > 0) {
                        candidates.push(...matchedKnown);
                        return;
                    }

                    if (isLikelyCityCandidate(value) && /^[\p{Lu}][\p{L}'\- ]+$/u.test(value) && value.split(/\s+/).length === 1) {
                        candidates.push(value);
                    }
                });
            }

            return dedupeCaseInsensitive(candidates.filter(isLikelyCityCandidate)).slice(0, 20);
        }

        function getCharacterCities(char) {
            if (!char || typeof char !== 'object') return [];

            const fromPlaces = getCharacterPlaces(char).filter(isLikelyCityCandidate);

            let manualCities = [];
            const localizedCities = Array.isArray(char?.localized?.[currentLocale]?.cities)
                ? char.localized[currentLocale].cities
                : [];

            if (Array.isArray(char.cities) && char.cities.length > 0) {
                manualCities = dedupeCaseInsensitive(localizedCities.length > 0 ? localizedCities : char.cities).filter(isLikelyCityCandidate);
            }

            if (manualCities.length === 0 && typeof char.cities === 'string' && char.cities.trim()) {
                const fromString = char.cities.split(',').map(item => item.trim()).filter(Boolean);
                manualCities = dedupeCaseInsensitive(fromString).filter(isLikelyCityCandidate);
            }

            const merged = dedupeCityReferences([...fromPlaces, ...manualCities]).filter(isLikelyCityCandidate);
            if (merged.length > 0) return merged;

            return dedupeCityReferences(
                extractCitiesFromBirthPlaceAndPlaces(getCharacterBirthPlace(char), char.places, getKnownCitiesUniverse())
            ).filter(isLikelyCityCandidate);
        }

        function enrichCharacterWithCities(char) {
            if (!char || typeof char !== 'object') return char;
            const birthPlace = getCharacterBirthPlace(char);
            return {
                ...char,
                name: getCharacterName(char),
                type: getCharacterType(char),
                description: getCharacterDescription(char),
                nation: getCharacterNation(char),
                birth_place: birthPlace,
                cities: getCharacterCities(char),
                places: getCharacterPlaces(char),
                events: getCharacterEvents(char)
            };
        }

        // ==========================================
        // GESTIONE API KEY
        // ==========================================
        function initializeApiKey() {
            const stored = localStorage.getItem('deepseek_api_key');
            if (stored) {
                deepseekApiKey = stored;
                updateApiStatus(true);
            }
        }

        function openApiKeyModal() {
            apiKeyModal.classList.add('active');
            apiKeyInput.value = deepseekApiKey || '';
            if (deepseekApiKey) {
                apiKeyInput.placeholder = t('api.placeholderSaved');
            }
        }

        function closeApiKeyModal() {
            apiKeyModal.classList.remove('active');
        }

        function saveApiKey() {
            const key = apiKeyInput.value.trim();
            if (!key && !deepseekApiKey) {
                apiStatus.textContent = t('api.invalidKey');
                apiStatus.className = 'api-status disconnected';
                return;
            }
            if (key) {
                localStorage.setItem('deepseek_api_key', key);
                deepseekApiKey = key;
            }
            updateApiStatus(true);
            closeApiKeyModal();
            searchStatus.textContent = t('api.configuredSuccess');
        }

        function updateApiStatus(connected) {
            if (connected && deepseekApiKey) {
                apiStatus.textContent = t('api.configured');
                apiStatus.className = 'api-status connected';
            } else {
                apiStatus.textContent = t('api.notConfigured');
                apiStatus.className = 'api-status disconnected';
            }
        }

        // ==========================================
        // GESTIONE CACHE LOCALSTORAGE
        // ==========================================
        function getLocalCache(cacheKey) {
            try {
                const stored = localStorage.getItem(`cache_${cacheKey}`);
                if (!stored) return null;

                const cached = JSON.parse(stored);
                if (cached.version !== CACHE_VERSION) return null;

                const expiryMs = CACHE_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
                if (Date.now() - cached.timestamp > expiryMs) {
                    localStorage.removeItem(`cache_${cacheKey}`);
                    return null;
                }

                return cached.data;
            } catch (e) {
                console.error('Cache read error:', e);
                return null;
            }
        }

        function setLocalCache(cacheKey, data) {
            try {
                const toStore = {
                    version: CACHE_VERSION,
                    timestamp: Date.now(),
                    data: data
                };
                localStorage.setItem(`cache_${cacheKey}`, JSON.stringify(toStore));
            } catch (e) {
                console.error('Cache write error:', e);
            }
        }

        function getCacheSize() {
            let total = 0;
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('cache_')) {
                    total += localStorage.getItem(key).length;
                }
            }
            return (total / 1024).toFixed(2);
        }

        function getManagedCacheKeys() {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('cache_') || key === SEED_LOCAL_CACHE_KEY) {
                    keys.push(key);
                }
            }
            return keys.sort();
        }

        function buildRuntimeKbV2Payload(characters = []) {
            return {
                meta: {
                    schemaVersion: KB_SCHEMA_VERSION,
                    canonicalLanguage: DEFAULT_LANGUAGE,
                    supportedLanguages: SUPPORTED_LANGUAGES,
                    cachedAt: new Date().toISOString()
                },
                places: Array.from(kbV2Places.values()),
                events: Array.from(kbV2Events.values()),
                characters
            };
        }

        function buildCharacterIdentityKey(char) {
            if (char?.sourceId || (typeof char?.id === 'string' && char.id.startsWith('char_'))) return String(char.sourceId || char.id);
            return `${String(getCharacterName(char) || char?.name || '').toLowerCase()}|${Number.parseInt(char?.birth, 10)}|${Number.parseInt(char?.death, 10)}`;
        }

        function pickPreferredText(primary, secondary, fallback = '') {
            const left = String(primary || '').trim();
            const right = String(secondary || '').trim();
            if (!left) return right || fallback;
            if (!right) return left || fallback;

            const genericTokens = ['sconosciuto', 'dato da wikidata', 'cache-import'];
            const leftGeneric = genericTokens.some(token => left.toLowerCase().includes(token));
            const rightGeneric = genericTokens.some(token => right.toLowerCase().includes(token));
            if (leftGeneric && !rightGeneric) return right;
            if (rightGeneric && !leftGeneric) return left;
            return right.length > left.length ? right : left;
        }

        function mergeCharacterPayload(base, incoming) {
            if (base?.labels || incoming?.labels) {
                return {
                    ...base,
                    ...incoming,
                    labels: mergeLabels(base?.labels, incoming?.labels),
                    placeIds: dedupeCaseInsensitive([...(base?.placeIds || []), ...(incoming?.placeIds || [])]),
                    eventIds: dedupeCaseInsensitive([...(base?.eventIds || []), ...(incoming?.eventIds || [])])
                };
            }

            const merged = {
                ...base,
                ...incoming,
                name: pickPreferredText(base?.name, incoming?.name),
                birth: Number.parseInt(base?.birth ?? incoming?.birth, 10),
                death: Number.parseInt(base?.death ?? incoming?.death, 10),
                type: pickPreferredText(base?.type, incoming?.type, 'Personaggio storico'),
                lat: Number.isFinite(Number.parseFloat(incoming?.lat)) ? Number.parseFloat(incoming.lat) : Number.parseFloat(base?.lat),
                lon: Number.isFinite(Number.parseFloat(incoming?.lon)) ? Number.parseFloat(incoming.lon) : Number.parseFloat(base?.lon),
                birth_place: pickPreferredText(base?.birth_place ?? base?.location, incoming?.birth_place ?? incoming?.location, 'Sconosciuto'),
                description: pickPreferredText(base?.description, incoming?.description, 'Personaggio storico'),
                nation: pickPreferredText(base?.nation, incoming?.nation, 'Sconosciuta'),
                source: pickPreferredText(base?.source, incoming?.source, 'deepseek_llm'),
                city_coordinates: mergeCityCoordinates(base?.city_coordinates, incoming?.city_coordinates)
            };

            merged.places = dedupeCaseInsensitive([...(Array.isArray(base?.places) ? base.places : []), ...(Array.isArray(incoming?.places) ? incoming.places : [])]).slice(0, 12);
            merged.events = dedupeCaseInsensitive([...(Array.isArray(base?.events) ? base.events : []), ...(Array.isArray(incoming?.events) ? incoming.events : [])]).slice(0, 8);
            merged.cities = dedupeCaseInsensitive([...(Array.isArray(base?.cities) ? base.cities : []), ...(Array.isArray(incoming?.cities) ? incoming.cities : [])])
                .filter(isLikelyCityCandidate)
                .slice(0, 20);

            if (merged.places.length === 0) {
                merged.places = [merged.birth_place];
            }
            if (merged.events.length === 0) {
                merged.events = ['Evento storico medievale'];
            }
            if (merged.cities.length === 0) {
                merged.cities = extractCitiesFromBirthPlaceAndPlaces(merged.birth_place, merged.places, getKnownCitiesUniverse());
            }

            return merged;
        }

        function consolidateSearchResults(results) {
            const mergedByIdentity = new Map();
            results.forEach((char) => {
                const key = buildCharacterIdentityKey(char);
                if (!mergedByIdentity.has(key)) {
                    mergedByIdentity.set(key, char);
                    return;
                }
                mergedByIdentity.set(key, mergeCharacterPayload(mergedByIdentity.get(key), char));
            });
            return Array.from(mergedByIdentity.values());
        }

        function findExistingCharacterReference(identityKey) {
            const inSeed = medievalData.characters.find(char => buildCharacterIdentityKey(char) === identityKey);
            if (inSeed) return inSeed;
            return remoteCharacters.find(char => buildCharacterIdentityKey(char) === identityKey) || null;
        }

        function mergeIntoExistingCharacter(incomingChar) {
            const existing = findExistingCharacterReference(buildCharacterIdentityKey(incomingChar));
            if (!existing) return false;

            Object.assign(existing, mergeCharacterPayload(existing, incomingChar));
            return true;
        }

        function parseRequestedResultLimit(query) {
            const text = String(query || '');
            const match = text.match(/(?:al massimo|max(?:imum)?|fino a|non piu di)\s*(\d{1,2})/i)
                || text.match(/(\d{1,2})\s+personagg/i);
            if (!match) return 5;

            const parsed = Number.parseInt(match[1], 10);
            if (Number.isNaN(parsed)) return 5;
            return Math.max(1, Math.min(parsed, 10));
        }

        function buildSearchReview(results, cacheKey, originalQuery) {
            const consolidatedResults = consolidateSearchResults(results);
            const existingKeys = new Set(getAllCharacters().map(buildCharacterIdentityKey));
            const entries = consolidatedResults.map((char, index) => ({
                char,
                index,
                identityKey: buildCharacterIdentityKey(char),
                duplicate: existingKeys.has(buildCharacterIdentityKey(char)),
                selected: !existingKeys.has(buildCharacterIdentityKey(char))
            }));

            return {
                cacheKey,
                originalQuery,
                results: consolidatedResults,
                entries,
                duplicateCount: entries.filter(item => item.duplicate).length,
                newCount: entries.filter(item => !item.duplicate).length
            };
        }

        function closeSearchReviewModal() {
            searchReviewModal.classList.remove('active');
            searchReviewList.innerHTML = '';
            searchReviewSummary.innerHTML = '';
            pendingSearchReview = null;
        }

        function openUtilityDrawer() {
            closeEnrichmentDrawer();
            closeKbEditorDrawer();
            renderCityRegistryList();
            utilityDrawer.classList.add('open');
            utilityDrawer.setAttribute('aria-hidden', 'false');
            utilityBackdrop.classList.add('active');
        }

        function closeUtilityDrawer() {
            utilityDrawer.classList.remove('open');
            utilityDrawer.setAttribute('aria-hidden', 'true');
            utilityBackdrop.classList.remove('active');
        }

        function openEnrichmentDrawer() {
            closeUtilityDrawer();
            closeKbEditorDrawer();
            enrichmentDrawer.classList.add('open');
            enrichmentDrawer.setAttribute('aria-hidden', 'false');
            enrichmentBackdrop.classList.add('active');
        }

        function closeEnrichmentDrawer() {
            enrichmentDrawer.classList.remove('open');
            enrichmentDrawer.setAttribute('aria-hidden', 'true');
            enrichmentBackdrop.classList.remove('active');
        }

        function openKbEditorDrawer() {
            closeUtilityDrawer();
            closeEnrichmentDrawer();
            kbEditorDrawer.classList.add('open');
            kbEditorDrawer.setAttribute('aria-hidden', 'false');
            kbEditorBackdrop.classList.add('active');
            kbEditorFeedback.textContent = '';
            refreshKbEditorList();
        }

        function closeKbEditorDrawer() {
            kbEditorDrawer.classList.remove('open');
            kbEditorDrawer.setAttribute('aria-hidden', 'true');
            kbEditorBackdrop.classList.remove('active');
        }

        function setKbEditorAuthState(isAuthenticated) {
            kbEditorAuthenticated = Boolean(isAuthenticated);
            if (kbEditorAuthenticated) {
                localStorage.setItem(KB_EDITOR_AUTH_STORAGE_KEY, '1');
                kbEditorMain.classList.add('unlocked');
                kbEditorMain.setAttribute('aria-hidden', 'false');
                kbEditorAuthStatus.textContent = t('kb.statusUnlocked');
                refreshKbEditorList();
                return;
            }

            localStorage.removeItem(KB_EDITOR_AUTH_STORAGE_KEY);
            kbEditorMain.classList.remove('unlocked');
            kbEditorMain.setAttribute('aria-hidden', 'true');
            kbEditorAuthStatus.textContent = t('kb.statusLocked');
            kbEditorSelectedId = null;
            kbEditorList.innerHTML = '';
            kbEditorListStatus.textContent = t('kb.protectedArea');
            clearKbEditorForm();
        }

        function getKbEditorCharacters() {
            return getAllCharacters()
                .slice()
                .sort((left, right) => String(left.name || '').localeCompare(String(right.name || ''), 'it', { sensitivity: 'base' }));
        }

        function clearKbEditorForm() {
            kbFieldId.value = '';
            kbFieldName.value = '';
            kbFieldBirth.value = '';
            kbFieldDeath.value = '';
            kbFieldType.value = '';
            kbFieldNation.value = '';
            kbFieldLat.value = '';
            kbFieldLon.value = '';
            kbFieldBirthPlace.value = '';
            kbFieldCities.value = '';
            kbFieldPlaces.value = '';
            kbFieldEvents.value = '';
            kbFieldDescription.value = '';
        }

        function findCharacterReferenceById(id) {
            if (typeof id === 'string' && id.startsWith('char_')) {
                return medievalData.characters.find(char => char.sourceId === id || char.id === id)
                    || remoteCharacters.find(char => char.sourceId === id || char.id === id)
                    || null;
            }
            const parsedId = Number.parseInt(id, 10);
            if (Number.isNaN(parsedId)) return null;
            const fromSeed = medievalData.characters.find(char => Number.parseInt(char.id, 10) === parsedId);
            if (fromSeed) return fromSeed;
            return remoteCharacters.find(char => Number.parseInt(char.id, 10) === parsedId) || null;
        }

        function populateKbEditorForm(charId) {
            const target = findCharacterReferenceById(charId);
            if (!target) {
                clearKbEditorForm();
                kbEditorFeedback.textContent = t('feedback.kb.entryRemoved');
                return;
            }

            const enriched = enrichCharacterWithCities(target);
            kbFieldId.value = String(enriched.id || '');
            kbFieldName.value = String(enriched.name || '');
            kbFieldBirth.value = Number.isFinite(Number.parseInt(enriched.birth, 10)) ? String(enriched.birth) : '';
            kbFieldDeath.value = Number.isFinite(Number.parseInt(enriched.death, 10)) ? String(enriched.death) : '';
            kbFieldType.value = String(enriched.type || '');
            kbFieldNation.value = String(enriched.nation || '');
            kbFieldLat.value = Number.isFinite(Number.parseFloat(enriched.lat)) ? String(enriched.lat) : '';
            kbFieldLon.value = Number.isFinite(Number.parseFloat(enriched.lon)) ? String(enriched.lon) : '';
            kbFieldBirthPlace.value = getCharacterBirthPlace(enriched);
            kbFieldCities.value = (enriched.cities || []).join(', ');
            kbFieldPlaces.value = (Array.isArray(enriched.places) ? enriched.places : []).join(', ');
            kbFieldEvents.value = (Array.isArray(enriched.events) ? enriched.events : []).join(', ');
            kbFieldDescription.value = String(enriched.description || '');
        }

        function refreshKbEditorList() {
            if (!kbEditorAuthenticated) return;

            const filter = String(kbEditorSearchInput.value || '').trim().toLowerCase();
            const all = getKbEditorCharacters();
            const filtered = all.filter((char) => {
                if (!filter) return true;
                const haystack = [
                    String(char.id || ''),
                    String(char.name || ''),
                    String(char.birth_place || ''),
                    ...(Array.isArray(char.cities) ? char.cities : []),
                    ...(Array.isArray(char.places) ? char.places : [])
                ].join(' ').toLowerCase();
                return haystack.includes(filter);
            });

            kbEditorListStatus.textContent = t('kb.visibleEntries', {
                visible: filtered.length,
                total: all.length
            });

            if (filtered.length === 0) {
                kbEditorList.innerHTML = `<div class="kb-list-status">${t('kb.noEntries')}</div>`;
                clearKbEditorForm();
                return;
            }

            if (!filtered.some(char => String(char.id) === String(kbEditorSelectedId))) {
                kbEditorSelectedId = filtered[0].id;
            }

            kbEditorList.innerHTML = filtered.map((char) => {
                const activeClass = String(char.id) === String(kbEditorSelectedId) ? 'active' : '';
                return `
                    <button type="button" class="kb-list-item ${activeClass}" data-id="${char.id}">
                        <strong>${char.name}</strong>
                        <span>${char.birth}-${char.death} | ${getCharacterBirthPlace(char)}</span>
                    </button>
                `;
            }).join('');

            populateKbEditorForm(kbEditorSelectedId);
        }

        function parseCommaSeparatedField(text) {
            return dedupeCaseInsensitive(
                String(text || '')
                    .split(',')
                    .map(item => item.trim())
                    .filter(Boolean)
            );
        }

        async function saveKbEditorChanges() {
            if (!kbEditorAuthenticated) {
                kbEditorFeedback.textContent = t('feedback.kb.protectedSave');
                return;
            }

            const target = findCharacterReferenceById(kbFieldId.value);
            if (!target) {
                kbEditorFeedback.textContent = t('feedback.kb.entryMissingSave');
                return;
            }

            const name = kbFieldName.value.trim();
            const type = kbFieldType.value.trim();
            const birthPlace = kbFieldBirthPlace.value.trim();
            const birth = Number.parseInt(kbFieldBirth.value, 10);
            const death = Number.parseInt(kbFieldDeath.value, 10);
            const lat = Number.parseFloat(kbFieldLat.value);
            const lon = Number.parseFloat(kbFieldLon.value);
            const nation = kbFieldNation.value.trim();
            const cities = parseCommaSeparatedField(kbFieldCities.value).filter(isLikelyCityCandidate);
            const places = parseCommaSeparatedField(kbFieldPlaces.value);
            const events = parseCommaSeparatedField(kbFieldEvents.value);
            const description = kbFieldDescription.value.trim();

            if (!name || !type || !birthPlace) {
                kbEditorFeedback.textContent = t('feedback.kb.missingRequired');
                return;
            }

            if (Number.isNaN(birth) || Number.isNaN(death) || birth > death) {
                kbEditorFeedback.textContent = t('feedback.kb.invalidYears');
                return;
            }

            if (Number.isNaN(lat) || Number.isNaN(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
                kbEditorFeedback.textContent = t('feedback.kb.invalidCoordinates');
                return;
            }

            const basePayloadForTranslation = {
                name,
                type,
                nation: nation || target.nation || 'Sconosciuta',
                description: description || 'Descrizione non disponibile.',
                birth_place: birthPlace,
                cities: cities.length > 0 ? cities : [],
                places: places.length > 0 ? places : [],
                events: events.length > 0 ? events : []
            };

            let localized = normalizeTranslatedKbPayload({
                it: basePayloadForTranslation,
                en: basePayloadForTranslation,
                ru: basePayloadForTranslation
            }, basePayloadForTranslation);

            if (deepseekApiKey) {
                kbEditorSaveBtn.disabled = true;
                kbEditorFeedback.textContent = t('search.runningWithTerm', { term: name });
                try {
                    localized = await translateKbEditorContent(basePayloadForTranslation);
                } catch (error) {
                    console.warn('KB editor translation warning:', error);
                    kbEditorFeedback.textContent = String(error?.message || t('search.error', { message: 'translation failed' }));
                } finally {
                    kbEditorSaveBtn.disabled = false;
                }
            }

            const itPayload = localized.it;

            target.name = itPayload.name || name;
            target.type = itPayload.type || type;
            target.birth = birth;
            target.death = death;
            target.lat = lat;
            target.lon = lon;
            target.birth_place = itPayload.birth_place || birthPlace;
            target.nation = itPayload.nation || nation || target.nation || 'Sconosciuta';
            target.cities = itPayload.cities.length > 0 ? itPayload.cities : (cities.length > 0 ? cities : []);
            target.places = itPayload.places.length > 0 ? itPayload.places : (places.length > 0 ? places : []);
            target.events = itPayload.events.length > 0 ? itPayload.events : (events.length > 0 ? events : []);
            target.description = itPayload.description || description || 'Descrizione non disponibile.';

            target.labels = mergeLabels(target.labels, {
                it: {
                    name: localized.it.name,
                    type: localized.it.type,
                    description: localized.it.description,
                    nation: localized.it.nation
                },
                en: {
                    name: localized.en.name,
                    type: localized.en.type,
                    description: localized.en.description,
                    nation: localized.en.nation
                },
                ru: {
                    name: localized.ru.name,
                    type: localized.ru.type,
                    description: localized.ru.description,
                    nation: localized.ru.nation
                }
            });

            target.localized = {
                it: {
                    birth_place: localized.it.birth_place,
                    cities: localized.it.cities,
                    places: localized.it.places,
                    events: localized.it.events
                },
                en: {
                    birth_place: localized.en.birth_place,
                    cities: localized.en.cities,
                    places: localized.en.places,
                    events: localized.en.events
                },
                ru: {
                    birth_place: localized.ru.birth_place,
                    cities: localized.ru.cities,
                    places: localized.ru.places,
                    events: localized.ru.events
                }
            };

            if (target.sourceId || target.labels) {
                const placeNames = dedupeCaseInsensitive([
                    localized.it.birth_place,
                    ...(Array.isArray(localized.it.places) ? localized.it.places : []),
                    ...(Array.isArray(localized.it.cities) ? localized.it.cities : [])
                ]).filter(Boolean);

                const placeIds = placeNames
                    .map((nameItem) => ensurePlaceIdForLabel(nameItem, target.lat, target.lon, 'kb-editor-manual'))
                    .filter(Boolean);

                if (placeIds.length > 0) {
                    target.placeIds = dedupeCaseInsensitive([...(Array.isArray(target.placeIds) ? target.placeIds : []), ...placeIds]);
                    const birthPlaceId = ensurePlaceIdForLabel(localized.it.birth_place, target.lat, target.lon, 'kb-editor-manual');
                    target.birthPlaceId = birthPlaceId || target.birthPlaceId || target.placeIds[0] || '';
                    target.mainPlaceId = target.mainPlaceId || target.birthPlaceId || target.placeIds[0] || '';
                }
            }

            const newCitiesRegistered = registerCharacterCities(target);

            target.cities.forEach((cityName, index) => {
                const existing = getCityCoordinates(cityName);
                const fallbackCoords = hasValidCoordinates(target.lat, target.lon)
                    ? { lat: target.lat, lon: target.lon }
                    : { lat: NaN, lon: NaN };
                const coords = existing && hasValidCoordinates(existing.lat, existing.lon)
                    ? existing
                    : fallbackCoords;
                if (!hasValidCoordinates(coords.lat, coords.lon)) return;

                upsertCityRegistryEntry(cityName, coords.lat, coords.lon, {
                    estimated: existing ? existing.estimated === true : true,
                    source: 'kb-editor-translation',
                    labels: {
                        it: { name: localized.it.cities[index] || cityName },
                        en: { name: localized.en.cities[index] || localized.it.cities[index] || cityName },
                        ru: { name: localized.ru.cities[index] || localized.it.cities[index] || cityName }
                    }
                });
            });

            renderCityRegistryList();

            if (selectedCharacter && Number.parseInt(selectedCharacter.id, 10) === Number.parseInt(target.id, 10)) {
                selectedCharacter = target;
                selectedCenter = { lat: target.lat, lon: target.lon, label: target.name };
            }

            updateVisualization();
            refreshKbEditorList();
            createNetworkGraph(target);
            kbEditorFeedback.textContent = t('feedback.kb.saved', { name: target.name });
            searchStatus.textContent = t('status.kbUpdated', { name: target.name, count: newCitiesRegistered });
        }

        function exportKbEditorSnapshot() {
            if (!kbEditorAuthenticated) {
                kbEditorFeedback.textContent = t('feedback.kb.protectedExport');
                return;
            }

            const payload = buildConsolidatedDatabasePayload();
            const stamp = new Date().toISOString().replace(/[:.]/g, '-');
            downloadJson(`medieval_characters_seed_editor_${stamp}.json`, payload);
            kbEditorFeedback.textContent = t('feedback.kb.exportDone', { count: payload.characters.length });
        }

        function openNetworkPopup() {
            if (!currentNetworkData || !currentNetworkOptions || !currentNetworkClickHandler) {
                searchStatus.textContent = t('status.networkExpandMissing');
                return;
            }

            networkPopupModal.classList.add('active');
            renderNetworkGraph('networkPopup', true);
        }

        function closeNetworkPopup() {
            networkPopupModal.classList.remove('active');
            if (networkPopupInstance) {
                networkPopupInstance.destroy();
                networkPopupInstance = null;
            }
        }

        function renderNetworkGraph(containerId = 'network', forcePopup = false) {
            if (!currentNetworkData || !currentNetworkOptions || !currentNetworkClickHandler) return;

            const container = document.getElementById(containerId);
            if (!container) return;

            if (containerId === 'network') {
                if (window.networkInstance) {
                    window.networkInstance.destroy();
                }

                window.networkInstance = new vis.Network(container, currentNetworkData, currentNetworkOptions);
                window.networkInstance.on('click', currentNetworkClickHandler);
                return;
            }

            if (!forcePopup && !networkPopupModal.classList.contains('active')) return;

            if (networkPopupInstance) {
                networkPopupInstance.destroy();
            }

            networkPopupInstance = new vis.Network(container, currentNetworkData, currentNetworkOptions);
            networkPopupInstance.on('click', currentNetworkClickHandler);
        }

        function updateSearchReviewSummary(review) {
            const selectedIndexes = Array.from(searchReviewList.querySelectorAll('.review-checkbox:checked'))
                .map((checkbox) => Number.parseInt(checkbox.dataset.index, 10));
            const selectedEntries = review.entries.filter(entry => selectedIndexes.includes(entry.index));
            const selectedNew = selectedEntries.filter(entry => !entry.duplicate).length;
            const selectedDuplicates = selectedEntries.filter(entry => entry.duplicate).length;

            searchReviewSummary.innerHTML = t('review.summary', {
                cacheKey: review.cacheKey,
                results: review.results.length,
                newCount: review.newCount,
                duplicateCount: review.duplicateCount,
                selected: selectedEntries.length,
                selectedNew,
                selectedDuplicates
            });
        }

        function openSearchReviewModal(review) {
            pendingSearchReview = review;
            searchReviewTitle.textContent = t('review.query', { query: review.originalQuery });
            searchReviewList.innerHTML = review.entries.map((entry) => `
                <div class="review-item ${entry.duplicate ? 'duplicate' : 'new-item'}">
                    <input class="review-checkbox" type="checkbox" data-index="${entry.index}" ${entry.selected ? 'checked' : ''}>
                    <div class="review-item-body">
                        <strong>${getCharacterName(entry.char)}</strong>
                        <span class="review-badge ${entry.duplicate ? 'duplicate' : 'new-item'}">${entry.duplicate ? t('review.badgeExisting') : t('review.badgeNew')}</span><br>
                        <span>${entry.char.birth}-${entry.char.death} | ${getCharacterBirthPlace(entry.char)}</span><br>
                        <span style="color:#64748b;">${getCharacterType(entry.char)}</span>
                        <div class="review-help">${entry.duplicate ? t('review.helpExisting') : t('review.helpNew')}</div>
                    </div>
                </div>
            `).join('');
            updateSearchReviewSummary(review);
            searchReviewModal.classList.add('active');
        }

        function applyReviewedSearchResults() {
            if (!pendingSearchReview) return;

            const selectedIndexes = Array.from(searchReviewList.querySelectorAll('.review-checkbox:checked'))
                .map((checkbox) => Number.parseInt(checkbox.dataset.index, 10));
            const selectedEntries = pendingSearchReview.entries.filter(entry => selectedIndexes.includes(entry.index));

            if (selectedEntries.length === 0) {
                searchStatus.textContent = t('review.noneSelected');
                closeSearchReviewModal();
                return;
            }

            const selectedResults = selectedEntries.map(entry => entry.char);
            const duplicateEntries = selectedEntries.filter(entry => entry.duplicate);
            const newEntries = selectedEntries.filter(entry => !entry.duplicate).map(entry => entry.char);

            let mergedDuplicates = 0;
            duplicateEntries.forEach((entry) => {
                if (mergeIntoExistingCharacter(entry.char)) {
                    mergedDuplicates += 1;
                    registerCharacterCities(entry.char);
                }
            });

            const { cacheKey } = pendingSearchReview;
            setLocalCache(cacheKey, buildRuntimeKbV2Payload(selectedResults));
            const { newCharacters } = mergeOnlineCharacters(newEntries);
            const cacheSize = getCacheSize();
            closeSearchReviewModal();
            updateVisualization();
            searchStatus.textContent = t('review.saved', {
                newCount: newCharacters.length,
                merged: mergedDuplicates,
                size: cacheSize
            });

            if (newCharacters.length > 0) {
                const firstInserted = newCharacters[0];
                if (firstInserted) {
                    selectCharacter(firstInserted);
                }
            }
        }

        function removeManagedCacheByKey(rawKey) {
            const input = String(rawKey || '').trim();
            if (!input) return false;

            if (input === SEED_LOCAL_CACHE_KEY || input.startsWith('cache_')) {
                if (localStorage.getItem(input) == null) return false;
                localStorage.removeItem(input);
                return true;
            }

            const normalized = `cache_${input.toLowerCase()}`;
            if (localStorage.getItem(normalized) == null) return false;
            localStorage.removeItem(normalized);
            return true;
        }

        function clearManagedCache() {
            const keys = getManagedCacheKeys();
            keys.forEach((key) => localStorage.removeItem(key));
            return keys.length;
        }

        function downloadJson(filename, payload) {
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }

        function exportManagedCache() {
            const keys = getManagedCacheKeys();
            const cacheEntries = {};
            const aggregatedCharacters = [];
            const seenByIdentity = new Set();

            keys.forEach((key) => {
                const raw = localStorage.getItem(key);
                if (!raw) return;

                try {
                    const parsed = JSON.parse(raw);
                    cacheEntries[key] = parsed;

                    const payload = getCharactersFromCachePayload(parsed?.data ?? parsed);
                    payload.forEach((char) => {
                        if (!char || typeof char !== 'object') return;
                        const name = getCharacterName(char);
                        const birth = Number.parseInt(char.birth, 10);
                        const death = Number.parseInt(char.death, 10);
                        if (!name || Number.isNaN(birth) || Number.isNaN(death)) return;

                        const dedupeKey = buildCharacterIdentityKey(char);
                        if (seenByIdentity.has(dedupeKey)) return;
                        seenByIdentity.add(dedupeKey);
                        aggregatedCharacters.push(char);
                    });
                } catch (error) {
                    cacheEntries[key] = { parseError: true, rawValue: raw };
                }
            });

            const exportPayload = {
                meta: {
                    exportedAt: new Date().toISOString(),
                    cacheVersion: CACHE_VERSION,
                    cacheEntryCount: keys.length,
                    aggregatedCharactersCount: aggregatedCharacters.length
                },
                cacheEntries,
                aggregatedCharacters
            };

            const stamp = new Date().toISOString().replace(/[:.]/g, '-');
            downloadJson(`medieval_cache_export_${stamp}.json`, exportPayload);
            return exportPayload;
        }

        function normalizeImportedCharacter(raw, index) {
            if (!raw || typeof raw !== 'object') return null;

            const name = typeof raw.name === 'string' ? raw.name.trim() : '';
            const birth = Number.parseInt(raw.birth, 10);
            const death = Number.parseInt(raw.death, 10);
            const lat = Number.parseFloat(raw.lat);
            const lon = Number.parseFloat(raw.lon);
            const type = typeof raw.type === 'string' && raw.type.trim() ? raw.type.trim() : 'Personaggio storico';
            const birthPlaceRaw = typeof raw.birth_place === 'string' && raw.birth_place.trim()
                ? raw.birth_place.trim()
                : (typeof raw.location === 'string' && raw.location.trim() ? raw.location.trim() : 'Sconosciuto');
            const places = Array.isArray(raw.places) ? raw.places.filter(item => typeof item === 'string' && item.trim()).slice(0, 12) : [];
            const events = Array.isArray(raw.events) ? raw.events.filter(item => typeof item === 'string' && item.trim()).slice(0, 8) : [];
            const rawCities = Array.isArray(raw.cities)
                ? raw.cities
                : (typeof raw.cities === 'string' ? raw.cities.split(',') : []);
            const cities = rawCities.filter(item => typeof item === 'string' && item.trim()).slice(0, 20);
            const description = typeof raw.description === 'string' && raw.description.trim() ? raw.description.trim() : 'Personaggio importato da cache JSON.';
            const cityCoordinates = mergeCityCoordinates(raw.city_coordinates, raw.city_coords || raw.cities_with_coords);

            if (!name || Number.isNaN(birth) || Number.isNaN(death) || Number.isNaN(lat) || Number.isNaN(lon)) return null;
            if (birth < HISTORICAL_BOUNDS.min || death > HISTORICAL_BOUNDS.max || birth > death) return null;
            if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;

            const normalizedCities = cities.length
                ? dedupeCaseInsensitive(cities).filter(isLikelyCityCandidate)
                : extractCitiesFromBirthPlaceAndPlaces(birthPlaceRaw, places.length ? places : [birthPlaceRaw], getKnownCitiesUniverse());

            return {
                id: 40000 + index,
                name,
                birth,
                death,
                type: type.slice(0, 60),
                lat,
                lon,
                birth_place: birthPlaceRaw.slice(0, 90),
                places: places.length ? places : [birthPlaceRaw],
                cities: normalizedCities,
                city_coordinates: cityCoordinates,
                events: events.length ? events : ['Evento storico medievale'],
                description: description.slice(0, 700),
                source: typeof raw.source === 'string' && raw.source.trim() ? raw.source.trim() : 'cache-import',
                nation: typeof raw.nation === 'string' && raw.nation.trim() ? raw.nation.trim() : 'Sconosciuta'
            };
        }

        function mergeImportedCharactersIntoRemote(importedCharacters) {
            const existingKeys = new Set(
                [...medievalData.characters, ...remoteCharacters]
                    .map(buildCharacterIdentityKey)
            );

            const inserted = [];
            importedCharacters.forEach((char) => {
                const key = buildCharacterIdentityKey(char);
                if (existingKeys.has(key)) return;

                remoteCharacters.push({ ...char, id: remoteCharacterIdCounter++ });
                existingKeys.add(key);
                inserted.push(char);
            });

            return inserted.length;
        }

        function restoreCacheEntries(cacheEntries) {
            if (!cacheEntries || typeof cacheEntries !== 'object') return 0;

            let restored = 0;
            Object.entries(cacheEntries).forEach(([key, value]) => {
                if (!(key.startsWith('cache_') || key === SEED_LOCAL_CACHE_KEY)) return;
                try {
                    localStorage.setItem(key, JSON.stringify(value));
                    restored++;
                } catch (error) {
                    console.warn('Impossibile ripristinare cache key', key, error);
                }
            });

            return restored;
        }

        function collectCharactersFromImportPayload(payload) {
            if (!payload || typeof payload !== 'object') return [];

            if (Array.isArray(payload.aggregatedCharacters)) {
                return payload.aggregatedCharacters;
            }

            if (Array.isArray(payload.characters)) {
                return payload.characters;
            }

            const entries = payload.cacheEntries;
            if (!entries || typeof entries !== 'object') return [];

            const collected = [];
            Object.values(entries).forEach((entry) => {
                if (Array.isArray(entry)) {
                    collected.push(...entry);
                    return;
                }
                if (Array.isArray(entry?.characters)) {
                    collected.push(...entry.characters);
                    return;
                }
                if (Array.isArray(entry?.data)) {
                    collected.push(...entry.data);
                }
            });

            return collected;
        }

        function collectKbV2PayloadsFromImportPayload(payload) {
            if (!payload || typeof payload !== 'object') return [];

            const chunks = [];

            if (Array.isArray(payload.characters) || Array.isArray(payload.places) || Array.isArray(payload.events)) {
                chunks.push(payload);
            }

            if (payload.cacheEntries && typeof payload.cacheEntries === 'object') {
                Object.values(payload.cacheEntries).forEach((entry) => {
                    const candidate = entry?.data ?? entry;
                    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return;
                    if (Array.isArray(candidate.characters) || Array.isArray(candidate.places) || Array.isArray(candidate.events)) {
                        chunks.push(candidate);
                    }
                });
            }

            return chunks;
        }

        function importManagedCachePayload(payload) {
            const normalizedChars = [];

            collectKbV2PayloadsFromImportPayload(payload).forEach((chunk) => {
                const normalized = normalizeKbV2Payload(chunk);
                normalizedChars.push(...normalized.characters);
            });

            if (normalizedChars.length === 0) {
                const rawChars = collectCharactersFromImportPayload(payload);
                normalizedChars.push(
                    ...rawChars
                        .map((char, index) => normalizeImportedCharacter(char, index))
                        .filter(Boolean)
                );
            }

            const restoredCacheEntries = restoreCacheEntries(payload?.cacheEntries);
            const inserted = mergeImportedCharactersIntoRemote(normalizedChars);

            if (inserted > 0) {
                const newest = remoteCharacters[remoteCharacters.length - 1];
                if (newest) {
                    selectedCharacter = newest;
                    selectedCenter = { lat: newest.lat, lon: newest.lon, label: newest.name };
                    setCurrentYear(newest.birth, { syncEpoch: true });
                }
            }

            updateVisualization();
            return {
                restoredCacheEntries,
                insertedCharacters: inserted,
                scannedCharacters: normalizedChars.length
            };
        }

        function buildConsolidatedDatabasePayload() {
            const existingByKey = new Map();
            const allChars = [...medievalData.characters, ...remoteCharacters];

            allChars.forEach((char, index) => {
                if (!char || typeof char !== 'object') return;
                const name = getCharacterName(char);
                const birth = Number.parseInt(char.birth, 10);
                const death = Number.parseInt(char.death, 10);
                if (!name || Number.isNaN(birth) || Number.isNaN(death)) return;

                const key = buildCharacterIdentityKey(char);
                if (existingByKey.has(key)) return;

                if (char.labels && char.sourceId) {
                    existingByKey.set(key, {
                        id: char.sourceId,
                        birth,
                        death,
                        birthPlaceId: char.birthPlaceId || '',
                        mainPlaceId: char.mainPlaceId || char.birthPlaceId || '',
                        placeIds: Array.isArray(char.placeIds) ? dedupeCaseInsensitive(char.placeIds) : [],
                        eventIds: Array.isArray(char.eventIds) ? dedupeCaseInsensitive(char.eventIds) : [],
                        labels: char.labels,
                        source: char.source || 'cache-consolidation'
                    });
                }
            });

            return {
                meta: {
                    schemaVersion: KB_SCHEMA_VERSION,
                    canonicalLanguage: DEFAULT_LANGUAGE,
                    supportedLanguages: SUPPORTED_LANGUAGES,
                    generatedAt: new Date().toISOString(),
                    period: {
                        label: 'Esteso',
                        start: HISTORICAL_BOUNDS.min,
                        end: HISTORICAL_BOUNDS.max
                    },
                    model: 'deepseek-chat/cache-consolidation',
                    target: existingByKey.size,
                    actual: existingByKey.size
                },
                places: Array.from(kbV2Places.values()).sort((a, b) => a.id.localeCompare(b.id)),
                events: Array.from(kbV2Events.values()).sort((a, b) => a.id.localeCompare(b.id)),
                characters: Array.from(existingByKey.values()).sort((a, b) => a.id.localeCompare(b.id))
            };
        }

        function normalizeSeedCharacter(raw, index) {
            if (!raw || typeof raw !== 'object') return null;

            const name = typeof raw.name === 'string' ? raw.name.trim() : '';
            const birth = parseInt(raw.birth, 10);
            const death = parseInt(raw.death, 10);
            const lat = parseFloat(raw.lat);
            const lon = parseFloat(raw.lon);
            const type = typeof raw.type === 'string' && raw.type.trim() ? raw.type.trim() : 'Personaggio storico';
            const birthPlace = typeof raw.birth_place === 'string' && raw.birth_place.trim()
                ? raw.birth_place.trim()
                : (typeof raw.location === 'string' && raw.location.trim() ? raw.location.trim() : 'Sconosciuto');
            const events = Array.isArray(raw.events) ? raw.events.filter(e => typeof e === 'string' && e.trim()).slice(0, 8) : [];
            const places = Array.isArray(raw.places) ? raw.places.filter(p => typeof p === 'string' && p.trim()).slice(0, 12) : [];
            const rawCities = Array.isArray(raw.cities) ? raw.cities : (typeof raw.cities === 'string' ? raw.cities.split(',') : []);
            const cities = rawCities.filter(c => typeof c === 'string' && c.trim()).slice(0, 20);
            const description = typeof raw.description === 'string' && raw.description.trim() ? raw.description.trim() : 'Personaggio generato automaticamente da dataset locale.';

            if (!name || Number.isNaN(birth) || Number.isNaN(death) || Number.isNaN(lat) || Number.isNaN(lon)) return null;
            if (birth > death || birth < HISTORICAL_BOUNDS.min || death > HISTORICAL_BOUNDS.max) return null;
            if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;

            return {
                id: 20000 + index,
                name,
                birth,
                death,
                type,
                lat,
                lon,
                birth_place: birthPlace,
                events: events.length ? events : ['Evento storico medievale'],
                places: places.length ? places : [birthPlace],
                cities: cities.length ? dedupeCaseInsensitive(cities) : extractCitiesFromBirthPlaceAndPlaces(birthPlace, places.length ? places : [birthPlace]),
                description
            };
        }

        function mergeSeedCharacters(seedCharacters) {
            if (!Array.isArray(seedCharacters) || seedCharacters.length === 0) return 0;

            const existingKeySet = new Set(
                medievalData.characters.map(buildCharacterIdentityKey)
            );

            let inserted = 0;
            seedCharacters.forEach(char => {
                const key = buildCharacterIdentityKey(char);
                if (!existingKeySet.has(key)) {
                    medievalData.characters.push(char);
                    existingKeySet.add(key);
                    inserted++;
                }
            });

            return inserted;
        }

        async function loadSeedCharacters() {
            // 1) Prova file locale seed (autoritativo — data/ poi fallback root)
            for (let i = 0; i < SEED_DATA_PATHS.length; i += 1) {
                const seedPath = SEED_DATA_PATHS[i];
                try {
                    const response = await fetch(seedPath, { cache: 'no-store' });
                    if (!response.ok) continue;

                    const parsed = await response.json();
                    if (parsed?.meta?.schemaVersion !== KB_SCHEMA_VERSION) {
                        console.warn(`Dataset ${seedPath} ignorato: schemaVersion v2 richiesto.`);
                        continue;
                    }
                    const normalized = normalizeKbV2Payload(parsed);
                    const count = mergeSeedCharacters(normalized.characters);
                    initializeCityRegistry();

                    localStorage.setItem(SEED_LOCAL_CACHE_KEY, JSON.stringify(parsed));

                    return { loaded: count, source: seedPath };
                } catch (error) {
                    console.warn(`Impossibile caricare dataset seed da ${seedPath}.`, error);
                }
            }

            // 2) Fallback: cache browser (solo se file non disponibile, es. offline)
            const cached = localStorage.getItem(SEED_LOCAL_CACHE_KEY);
            if (cached) {
                try {
                    const parsed = JSON.parse(cached);
                    if (parsed?.meta?.schemaVersion !== KB_SCHEMA_VERSION) {
                        localStorage.removeItem(SEED_LOCAL_CACHE_KEY);
                        throw new Error('Seed cache non v2');
                    }
                    const normalized = normalizeKbV2Payload(parsed);
                    const count = mergeSeedCharacters(normalized.characters);
                    initializeCityRegistry();
                    return { loaded: count, source: 'cache-browser-fallback' };
                } catch (error) {
                    console.warn('Cache dataset locale non valida.', error);
                }
            }

            return { loaded: 0, source: 'file-missing' };
        }

        function getAllCharacters() {
            return [...medievalData.characters, ...remoteCharacters].map(enrichCharacterWithCities);
        }

        function setCurrentYear(year, options = {}) {
            const syncEpoch = Boolean(options.syncEpoch);
            const requested = Number.parseInt(year, 10);
            const safeRequested = Number.isNaN(requested) ? getCurrentEpoch().min : requested;

            if (syncEpoch && selectedEpochKey !== 'all') {
                selectedEpochKey = inferEpochByYear(safeRequested);
                epochSelect.value = selectedEpochKey;
            }

            const epoch = getCurrentEpoch();
            const minBound = selectedEpochKey === 'all' ? HISTORICAL_BOUNDS.min : epoch.min;
            const maxBound = selectedEpochKey === 'all' ? HISTORICAL_BOUNDS.max : epoch.max;
            const bounded = Math.max(minBound, Math.min(maxBound, safeRequested));
            currentYear = bounded;
            yearSlider.value = String(bounded);
            configureYearSliderForEpoch();
        }

        function updateRadiusCircle() {
            if (radiusCircle) {
                map.removeLayer(radiusCircle);
                radiusCircle = null;
            }

            if (!selectedCenter) return;

            radiusCircle = L.circle([selectedCenter.lat, selectedCenter.lon], {
                radius: currentRadius * 1000,
                color: '#2a5298',
                fillColor: '#2a5298',
                fillOpacity: 0.08,
                weight: 2,
                dashArray: '6 4'
            }).addTo(map);
        }

        yearSlider.addEventListener('input', (e) => {
            currentYear = parseInt(e.target.value);
            updateYearDisplay();
            updateVisualization();
        });

        epochSelect.addEventListener('change', (event) => {
            selectedEpochKey = event.target.value in HISTORICAL_EPOCHS ? event.target.value : 'medieval';
            configureYearSliderForEpoch();
            searchStatus.textContent = selectedEpochKey === 'all'
                ? t('status.allPeriodActive', { min: HISTORICAL_BOUNDS.min, max: HISTORICAL_BOUNDS.max })
                : t('status.epochSelected', { label: getCurrentEpoch().label, min: yearSlider.min, max: yearSlider.max });
            updateVisualization();
        });

        radiusSlider.addEventListener('input', (e) => {
            currentRadius = parseInt(e.target.value);
            radiusDisplay.textContent = `${currentRadius} km`;
            updateVisualization();
        });

        languageSelect?.addEventListener('change', (event) => {
            const nextLocale = SUPPORTED_LANGUAGES.includes(event.target.value)
                ? event.target.value
                : DEFAULT_LANGUAGE;
            currentLocale = nextLocale;
            localStorage.setItem('app_locale', currentLocale);
            applyTranslations();
            renderCityRegistryList();
            refreshKbEditorList();
            updateVisualization();
            if (selectedCharacter) {
                createNetworkGraph(selectedCharacter);
            }
            searchStatus.textContent = t('status.languageChanged');
        });

        clearSelectionBtn.addEventListener('click', () => {
            selectedCharacter = null;
            selectedCenter = null;
            searchStatus.textContent = t('status.clearSelection');
            updateVisualization();
            document.getElementById('networkInfo').innerHTML = t('network.infoInitial');
        });

        deleteCacheKeyBtn.addEventListener('click', () => {
            const rawKeys = cacheKeyInput.value
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean);

            if (rawKeys.length === 0) {
                const available = getManagedCacheKeys();
                searchStatus.textContent = t('status.cacheKeyRequired', {
                    keys: available.slice(0, 6).join(', ') || 'none'
                });
                return;
            }

            let removed = 0;
            rawKeys.forEach((key) => {
                if (removeManagedCacheByKey(key)) removed++;
            });

            const cacheSize = getCacheSize();
            searchStatus.textContent = t('status.cacheUpdated', {
                removed,
                total: rawKeys.length,
                size: cacheSize
            });
        });

        clearCacheBtn.addEventListener('click', () => {
            const removed = clearManagedCache();
            const cacheSize = getCacheSize();
            searchStatus.textContent = t('status.cacheCleared', { removed, size: cacheSize });
        });

        exportCacheBtn.addEventListener('click', () => {
            const exported = exportManagedCache();
            searchStatus.textContent = t('status.cacheExportDone', {
                keys: exported.meta.cacheEntryCount,
                characters: exported.meta.aggregatedCharactersCount
            });
        });

        importCacheBtn.addEventListener('click', () => {
            importCacheFileInput.value = '';
            importCacheFileInput.click();
        });

        importCacheFileInput.addEventListener('change', async (event) => {
            const file = event.target.files && event.target.files[0];
            if (!file) return;

            try {
                const text = await file.text();
                const payload = JSON.parse(text);
                const result = importManagedCachePayload(payload);
                searchStatus.textContent = t('status.cacheImportDone', {
                    restored: result.restoredCacheEntries,
                    inserted: result.insertedCharacters,
                    scanned: result.scannedCharacters
                });
            } catch (error) {
                console.error('Import cache error:', error);
                searchStatus.textContent = t('status.cacheImportFailed', { message: error.message });
            }
        });

        consolidateDbBtn.addEventListener('click', () => {
            try {
                const payload = buildConsolidatedDatabasePayload();
                const stamp = new Date().toISOString().replace(/[:.]/g, '-');
                downloadJson(`medieval_characters_seed_consolidated_${stamp}.json`, payload);
                searchStatus.textContent = t('status.consolidationReady', { count: payload.characters.length });
            } catch (error) {
                console.error('Consolidation error:', error);
                searchStatus.textContent = t('status.consolidationFailed', { message: error.message });
            }
        });

        setupApiKeyBtn.addEventListener('click', () => {
            openApiKeyModal();
        });

        map.on('click', (e) => {
            selectedCharacter = null;

            selectedCenter = {
                lat: e.latlng.lat,
                lon: e.latlng.lng,
                label: t('map.selectedPoint')
            };
            searchStatus.textContent = t('status.mapClickFilter', {
                lat: e.latlng.lat.toFixed(3),
                lon: e.latlng.lng.toFixed(3),
                radius: currentRadius
            });

            updateVisualization();
        });

        // ==========================================
        // FUNZIONI DI FILTRAGGIO
        // ==========================================
        function filterCharactersByYear(year, characters = getAllCharacters()) {
            // NOTA PER ESPANSIONE: Aggiungere filtro per decennio/secolo/epoca storica
            // Esempio: if (selectedPeriod === 'alto_medioevo') return chars.filter(c => c.birth < 1000)

            if (selectedEpochKey === 'all') {
                return characters;
            }
            
            return characters.filter(char => {
                // Il personaggio Ã¨ "attivo" se Ã¨ vivo in quell'anno
                return char.birth <= year && char.death >= year;
            });
        }

        function filterByRadius(centerLat, centerLon, radiusKm, characters) {
            // NOTA PER ESPANSIONE: Usare PostGIS per query spaziali piÃ¹ precise
            // ST_DWithin(geog, ST_SetSRID(ST_MakePoint(lon, lat), 4326)::geography, radius_meters)
            
            if (centerLat == null || centerLon == null) return characters;
            
            return characters.filter(char => {
                const charLat = Number.parseFloat(char.lat);
                const charLon = Number.parseFloat(char.lon);
                if (hasValidCoordinates(charLat, charLon)) {
                    const distance = calculateDistance(centerLat, centerLon, charLat, charLon);
                    if (distance <= radiusKm) return true;
                }

                const cityCandidates = dedupeCaseInsensitive([
                    getCharacterBirthPlace(char),
                    ...getCharacterCities(char)
                ]);

                return cityCandidates.some((cityName) => {
                    const coords = getCityCoordinates(cityName);
                    if (!coords || !hasValidCoordinates(coords.lat, coords.lon)) return false;
                    const distance = calculateDistance(centerLat, centerLon, coords.lat, coords.lon);
                    return distance <= radiusKm;
                });
            });
        }

        function filterByPlaceMention(placeName, characters) {
            if (!placeName) return [];
            const nameLower = placeName.toLowerCase();
            return characters.filter(char => {
                // Controlla cities (campo principale, giÃ  arricchito)
                if (Array.isArray(char.cities) && char.cities.some(c => String(c).toLowerCase() === nameLower)) return true;
                // Controlla places (luoghi storici del personaggio)
                if (Array.isArray(char.places) && char.places.some(p => String(p).toLowerCase() === nameLower)) return true;
                // Controlla birth_place
                if (typeof char.birth_place === 'string' && char.birth_place.toLowerCase().includes(nameLower)) return true;
                // Controlla location (legacy)
                if (typeof char.location === 'string' && char.location.toLowerCase().includes(nameLower)) return true;
                // Fallback: cittÃ  derivate
                try {
                    const derived = getCharacterCities(char);
                    if (derived.some(c => c.toLowerCase() === nameLower)) return true;
                } catch(e) { console.warn('filterByPlaceMention error for char', char.name, e); }
                return false;
            });
        }

        function isSelectedPlaceContext() {
            if (!selectedCenter || !selectedCenter.label || selectedCharacter) return false;
            const label = selectedCenter.label;
            // Ãˆ un luogo noto se compare in medievalData.places OPPURE
            // se almeno un personaggio lo ha tra cities o places
            if (medievalData.places.some(place => place.name === label)) return true;
            return medievalData.characters.some(char =>
                (Array.isArray(char.cities) && char.cities.some(c => c.toLowerCase() === label.toLowerCase())) ||
                (Array.isArray(char.places) && char.places.some(p => p.toLowerCase() === label.toLowerCase()))
            );
        }

        function calculateDistance(lat1, lon1, lat2, lon2) {
            const R = 6371; // Raggio terrestre in km
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }

        function periodsOverlap(birth1, death1, birth2, death2) {
            // Due periodi si sovrappongono se:
            // birth1 <= death2 E death1 >= birth2
            return birth1 <= death2 && death1 >= birth2;
        }

        // ==========================================
        // AGGIORNAMENTO VISUALIZZAZIONE
        // ==========================================
        function updateVisualization() {
            // Rimuovi marker precedenti
            characterMarkers.forEach(m => map.removeLayer(m));
            characterMarkers = [];
            
            // Filtra personaggi
            let filteredChars = filterCharactersByYear(currentYear);

            if (selectedEpochKey !== 'all') {
                const epoch = getCurrentEpoch();
                filteredChars = filteredChars.filter((char) => char.birth <= epoch.max && char.death >= epoch.min);
            }
            
            // Se c'Ã¨ un centro selezionato via click/personaggio, applica filtro per raggio
            if (selectedCenter) {
                const byRadius = filterByRadius(
                    selectedCenter.lat,
                    selectedCenter.lon,
                    currentRadius,
                    filteredChars
                );

                // Se il contesto Ã¨ un luogo noto (es. Gerusalemme), includi anche chi ha quel luogo tra i percorsi storici.
                if (isSelectedPlaceContext()) {
                    const byPlace = filterByPlaceMention(selectedCenter.label, filteredChars);
                    filteredChars = Array.from(new Map([...byRadius, ...byPlace].map(char => [char.id, char])).values());
                    console.log('[DEBUG] Place context:', selectedCenter.label, '| byRadius:', byRadius.length, '| byPlace:', byPlace.length, '| union:', filteredChars.length, '| byPlace names:', byPlace.map(c => c.name));
                } else {
                    filteredChars = byRadius;
                }
            }

            updateRadiusCircle();
            
            // Aggiorna marker sulla mappa
            filteredChars.forEach(char => {
                const marker = L.marker([char.lat, char.lon])
                    .addTo(map)
                    .bindPopup(`
                        <b>${char.name}</b><br>
                        ${char.birth}-${char.death}<br>
                        <i>${char.type}</i><br>
                        <small>${getCharacterBirthPlace(char)}</small>
                    `)
                    .on('click', () => selectCharacter(char));
                
                characterMarkers.push(marker);
            });
            
            // Aggiorna lista personaggi
            updateCharacterList(filteredChars);
            
            // Aggiorna statistiche
            updateStats(filteredChars);

            if (filteredChars.length > DENSITY_WARNING_THRESHOLD) {
                searchStatus.textContent = t('status.densityWarning', { count: filteredChars.length });
            }

            if (isSelectedPlaceContext()) {
                const placeMatches = filterByPlaceMention(selectedCenter.label, filteredChars);

                if (placeMatches.length === 1) {
                    const pivot = placeMatches[0];
                    createNetworkGraph(pivot);
                    document.getElementById('networkInfo').innerHTML = t('network.placeSingle', {
                        place: selectedCenter.label,
                        year: currentYear,
                        era: t('year.ad'),
                        name: pivot.name
                    });
                } else {
                    createPlaceNetworkGraph(selectedCenter.label, filteredChars);
                    document.getElementById('networkInfo').innerHTML = t('network.placeMultiple', {
                        place: selectedCenter.label,
                        year: currentYear,
                        era: t('year.ad'),
                        edge: t('edge.contemporaryAt')
                    });
                }
            }
            
            // NOTA PER ESPANSIONE: Aggiungere clustering dei marker per grandi dataset
            // Usare Leaflet.markercluster plugin
        }

        function updateCharacterList(characters) {
            const listDiv = document.getElementById('characterList');
            
            if (characters.length === 0) {
                listDiv.innerHTML = `<div class="loading">${t('loading.noCharacters')}</div>`;
                return;
            }
            
            listDiv.innerHTML = characters.map(char => `
                <div class="character-card ${selectedCharacter && selectedCharacter.id === char.id ? 'active' : ''}" onclick='selectCharacterById(${JSON.stringify(char.id)})'>
                    <h3>${char.name}</h3>
                    <p><strong>${char.birth}-${char.death}</strong> | ${char.type}</p>
                    <p>${getCharacterBirthPlace(char)}</p>
                    <div>${char.events.map(e => `<span class="tag">${e}</span>`).join('')}</div>
                </div>
            `).join('');
        }

        function updateStats(characters) {
            document.getElementById('charCount').textContent = characters.length;
            document.getElementById('placeCount').textContent = new Set(characters.flatMap(c => getCharacterCities(c))).size;
            
            const allEvents = new Set();
            characters.forEach(c => c.events.forEach(e => allEvents.add(e)));
            document.getElementById('eventCount').textContent = allEvents.size;
            
            // Conta connessioni (citta condivise)
            let connections = 0;
            for (let i = 0; i < characters.length; i++) {
                for (let j = i + 1; j < characters.length; j++) {
                    const shared = getCharacterCities(characters[i]).filter(city => getCharacterCities(characters[j]).includes(city));
                    connections += shared.length;
                }
            }
            document.getElementById('connCount').textContent = connections;
        }

        // ==========================================
        // GESTIONE SELEZIONE PERSONAGGIO E GRAFO
        // ==========================================
        function selectCharacterById(id) {
            const char = getAllCharacters().find(c => String(c.id) === String(id));
            if (char) selectCharacter(char);
        }

        function selectCharacter(char) {
            selectedCharacter = char;
            selectedCenter = {
                lat: char.lat,
                lon: char.lon,
                label: char.name
            };
            map.setView([char.lat, char.lon], Math.max(map.getZoom(), 5));
            updateVisualization();
            
            // NOTA PER ESPANSIONE: Qui si potrebbe fare una query SPARQL per trovare
            // personaggi correlati attraverso eventi/citta comuni
            // Esempio: SELECT ?otherPerson WHERE { ?person :visitedPlace ?place . ?otherPerson :visitedPlace ?place }
            
            createNetworkGraph(char);
            
            document.getElementById('networkInfo').innerHTML = t('network.characterInfo', {
                name: char.name,
                cities: getCharacterCities(char).join(', '),
                events: char.events.join(', ')
            });
        }

        function getSharedValues(left, right) {
            const leftList = Array.isArray(left) ? left.map(item => String(item || '').trim()).filter(Boolean) : [];
            const rightList = Array.isArray(right) ? right.map(item => String(item || '').trim()).filter(Boolean) : [];
            const rightSet = new Set(rightList.map(item => item.toLowerCase()));
            return leftList.filter(item => rightSet.has(item.toLowerCase()));
        }

        function buildContemporaryContext(leftChar, rightChar) {
            const sharedCities = getSharedValues(getCharacterCities(leftChar), getCharacterCities(rightChar));
            const sharedEvents = getSharedValues(leftChar?.events, rightChar?.events);
            const sharedPlaces = getSharedValues(leftChar?.places, rightChar?.places);
            const overlaps = periodsOverlap(leftChar.birth, leftChar.death, rightChar.birth, rightChar.death);
            const hasSharedContext = sharedCities.length > 0 || sharedEvents.length > 0 || sharedPlaces.length > 0;
            const labelToken = sharedCities[0] || sharedEvents[0] || sharedPlaces[0] || 'periodo condiviso';
            return {
                sharedCities,
                sharedEvents,
                sharedPlaces,
                overlaps,
                hasSharedContext,
                labelToken,
                isContemporary: overlaps && sharedCities.length > 0
            };
        }

        function createNetworkGraph(centerChar) {
            const allCharacters = getAllCharacters();

            // Trova personaggi connessi: contemporanei con almeno una cittÃ  in comune (campo cities)
            const connectedChars = allCharacters.filter(char => {
                if (char.id === centerChar.id) return false;
                const context = buildContemporaryContext(char, centerChar);
                return context.isContemporary;
            });
            
            // Crea nodi
            const nodes = [];
            nodes.push({
                id: centerChar.id,
                label: centerChar.name,
                group: 'center',
                title: `${centerChar.type}\n${centerChar.birth}-${centerChar.death}`
            });
            
            connectedChars.forEach((char, index) => {
                const context = buildContemporaryContext(char, centerChar);
                nodes.push({
                    id: char.id,
                    label: char.name,
                    group: context.isContemporary ? 'contemporary' : 'nonContemporary',
                    title: `${char.type}\n${char.birth}-${char.death}\n${getCharacterBirthPlace(char)}`
                });
            });
            
            // Aggiungi nodi per citta
            getCharacterCities(centerChar).forEach((place, index) => {
                nodes.push({
                    id: `place:${index}`,
                    label: place,
                    group: 'place',
                    shape: 'diamond'
                });
            });

            // Aggiungi nodi per eventi
            const centerEvents = getCharacterEventEntries(centerChar);
            centerEvents.forEach((event, index) => {
                nodes.push({
                    id: `event:${index}`,
                    label: event.label,
                    eventKey: event.key,
                    group: 'event',
                    shape: 'box'
                });
            });
            
            // Crea archi
            const edges = [];
            
            // Archi da personaggio centrale a citta
            getCharacterCities(centerChar).forEach((place, index) => {
                edges.push({
                    from: centerChar.id,
                    to: `place:${index}`,
                    label: t('edge.visited'),
                    color: { color: '#2a5298' }
                });
            });

            // Archi da personaggio centrale a eventi
            centerEvents.forEach((event, index) => {
                edges.push({
                    from: centerChar.id,
                    to: `event:${index}`,
                    label: t('edge.participated'),
                    color: { color: '#8e44ad' }
                });
            });
            
            // Archi da personaggi connessi a citta/eventi condivisi
            connectedChars.forEach(char => {
                const context = buildContemporaryContext(char, centerChar);
                if (context.isContemporary) {
                    edges.push({
                        from: char.id,
                        to: centerChar.id,
                        label: `${t('edge.contemporaryAt')} ${context.sharedCities[0]}`,
                        color: { color: '#666666', dashes: true }
                    });
                }

                getCharacterCities(char).forEach(place => {
                    const centerCities = getCharacterCities(centerChar);
                    if (centerCities.includes(place)) {
                        const placeIndex = centerCities.indexOf(place);
                        edges.push({
                            from: char.id,
                            to: `place:${placeIndex}`,
                            color: { color: '#999999' }
                        });
                    }
                });

                const centerEventIndexByKey = new Map(centerEvents.map((event, index) => [event.key, index]));
                getCharacterEventEntries(char).forEach((event) => {
                    const eventIndex = centerEventIndexByKey.get(event.key);
                    if (eventIndex !== undefined) {
                        edges.push({
                            from: char.id,
                            to: `event:${eventIndex}`,
                            color: { color: '#b084cc' }
                        });
                    }
                });
            });
            
            // NOTA PER ESPANSIONE: Aggiungere piÃ¹ livelli di connessione
            // Attualmente mostra solo connessioni dirette (1Â° grado)
            // Si potrebbe espandere a 2Â° e 3Â° grado per mostrare l'internazionalitÃ 
            
            // Configura rete
            const data = { nodes: new vis.DataSet(nodes), edges: new vis.DataSet(edges) };
            
            const options = {
                nodes: {
                    font: { size: 12 },
                    borderWidth: 2,
                    shadow: true
                },
                edges: {
                    width: 1,
                    smooth: { type: 'continuous' }
                },
                groups: {
                    center: { color: { background: '#e74c3c', border: '#c0392b' }, size: 30 },
                    contemporary: { color: { background: '#facc15', border: '#ca8a04' } },
                    nonContemporary: { color: { background: '#3498db', border: '#1d4ed8' } },
                    place: { color: { background: '#2ecc71', border: '#27ae60' }, size: 20 },
                    event: { color: { background: '#9b59b6', border: '#7d3c98' }, size: 18 }
                },
                physics: {
                    enabled: true,
                    hierarchicalRepulsion: {
                        centralGravity: 0.0,
                        springLength: 100,
                        springConstant: 0.01,
                        nodeDistance: 120,
                        damping: 0.09
                    }
                },
                interaction: {
                    hover: true,
                    tooltipDelay: 200
                }
            };
            
            const clickHandler = function (params) {
                if (params.nodes.length > 0) {
                    const nodeId = params.nodes[0];
                    if (String(nodeId).startsWith('place:')) return;
                    if (String(nodeId).startsWith('event:')) {
                        const node = data.nodes.get(nodeId);
                        if (node) showEventParticipants(node.eventKey, node.label);
                        return;
                    }
                    const char = getAllCharacters().find(c => c.id === nodeId);
                    if (char) selectCharacter(char);
                }
            };

            currentNetworkData = data;
            currentNetworkOptions = options;
            currentNetworkClickHandler = clickHandler;
            renderNetworkGraph('network');
            if (networkPopupModal.classList.contains('active')) {
                renderNetworkGraph('networkPopup');
            }
        }

        function createPlaceNetworkGraph(placeName, visibleCharacters) {
            const placeNameLower = placeName.toLowerCase();
            const placeCharacters = visibleCharacters.filter(char => {
                if (Array.isArray(char.places) && char.places.some(p => String(p).toLowerCase() === placeNameLower)) return true;
                try {
                    const cities = getCharacterCities(char);
                    return cities.some(c => c.toLowerCase() === placeNameLower);
                } catch(e) { return false; }
            });

            const nodes = [{
                id: `place:center:${placeName}`,
                label: placeName,
                group: 'place',
                shape: 'diamond',
                title: `Luogo selezionato: ${placeName}`
            }];

            const eventMap = new Map();
            placeCharacters.forEach((char) => {
                getCharacterEventEntries(char).forEach((event) => {
                    if (!eventMap.has(event.key)) {
                        eventMap.set(event.key, event.label);
                    }
                });
            });
            const eventList = Array.from(eventMap.entries()).map(([key, label]) => ({ key, label }));
            const eventIndexByKey = new Map(eventList.map((event, index) => [event.key, index]));

            const contemporaryCharacterIds = new Set();
            for (let i = 0; i < placeCharacters.length; i++) {
                for (let j = i + 1; j < placeCharacters.length; j++) {
                    const left = placeCharacters[i];
                    const right = placeCharacters[j];
                    const context = buildContemporaryContext(left, right);
                    if (context.isContemporary) {
                        contemporaryCharacterIds.add(left.id);
                        contemporaryCharacterIds.add(right.id);
                    }
                }
            }

            placeCharacters.forEach(char => {
                nodes.push({
                    id: char.id,
                    label: char.name,
                    group: contemporaryCharacterIds.has(char.id) ? 'contemporary' : 'nonContemporary',
                    title: `${char.type}\n${char.birth}-${char.death}\n${getCharacterBirthPlace(char)}`
                });
            });

            eventList.forEach((event, index) => {
                nodes.push({
                    id: `place-event:${index}`,
                    label: event.label,
                    eventKey: event.key,
                    group: 'event',
                    shape: 'box'
                });
            });

            const edges = [];

            placeCharacters.forEach(char => {
                edges.push({
                    from: char.id,
                    to: `place:center:${placeName}`,
                    label: t('edge.presentAt'),
                    color: { color: '#2a5298' }
                });

                getCharacterEventEntries(char).forEach((event) => {
                    const eventIndex = eventIndexByKey.get(event.key);
                    if (eventIndex >= 0) {
                        edges.push({
                            from: char.id,
                            to: `place-event:${eventIndex}`,
                            color: { color: '#b084cc' }
                        });
                    }
                });
            });

            for (let i = 0; i < placeCharacters.length; i++) {
                for (let j = i + 1; j < placeCharacters.length; j++) {
                    const left = placeCharacters[i];
                    const right = placeCharacters[j];
                    const context = buildContemporaryContext(left, right);
                    if (context.isContemporary) {
                        edges.push({
                            from: left.id,
                            to: right.id,
                            label: `${t('edge.contemporaryAt')} ${context.sharedCities[0]}`,
                            color: { color: '#666666', dashes: true }
                        });
                    }
                }
            }

            const data = { nodes: new vis.DataSet(nodes), edges: new vis.DataSet(edges) };

            const options = {
                nodes: {
                    font: { size: 12 },
                    borderWidth: 2,
                    shadow: true
                },
                edges: {
                    width: 1,
                    smooth: { type: 'continuous' }
                },
                groups: {
                    contemporary: { color: { background: '#facc15', border: '#ca8a04' } },
                    nonContemporary: { color: { background: '#3498db', border: '#1d4ed8' } },
                    place: { color: { background: '#2ecc71', border: '#27ae60' }, size: 24 },
                    event: { color: { background: '#9b59b6', border: '#7d3c98' }, size: 18 }
                },
                physics: {
                    enabled: true,
                    hierarchicalRepulsion: {
                        centralGravity: 0.0,
                        springLength: 100,
                        springConstant: 0.01,
                        nodeDistance: 120,
                        damping: 0.09
                    }
                },
                interaction: {
                    hover: true,
                    tooltipDelay: 200
                }
            };

            const clickHandler = function (params) {
                if (params.nodes.length > 0) {
                    const nodeId = params.nodes[0];
                    if (String(nodeId).startsWith('place:')) return;
                    if (String(nodeId).startsWith('place-event:')) {
                        const node = data.nodes.get(nodeId);
                        if (node) showEventParticipants(node.eventKey, node.label);
                        return;
                    }
                    const char = getAllCharacters().find(c => c.id === nodeId);
                    if (char) selectCharacter(char);
                }
            };

            currentNetworkData = data;
            currentNetworkOptions = options;
            currentNetworkClickHandler = clickHandler;
            renderNetworkGraph('network');
            if (networkPopupModal.classList.contains('active')) {
                renderNetworkGraph('networkPopup');
            }
        }

        function showEventParticipants(eventKey, eventLabel = eventKey) {
            const allChars = getAllCharacters();
            const participants = allChars.filter(c => {
                const eventEntries = getCharacterEventEntries(c);
                return eventEntries.some(entry => entry.key === eventKey);
            });
            const infoDiv = document.getElementById('networkInfo');

            if (participants.length === 0) {
                infoDiv.innerHTML = t('network.eventEmpty', { event: eventLabel });
                return;
            }

            const cards = participants.map(c => `
                <div onclick="selectCharacterById(${c.id})" style="display:flex;align-items:baseline;gap:0.5rem;padding:0.35rem 0.4rem;border-bottom:1px solid #e2e8f0;cursor:pointer;border-radius:4px;transition:background 0.15s;" onmouseover="this.style.background='#f1f5f9'" onmouseout="this.style.background=''">
                    <span style="font-weight:600;color:#1e3c72;min-width:0;flex:1;">${c.name}</span>
                    <span style="font-size:0.78rem;color:#64748b;white-space:nowrap;">${c.birth}-${c.death}</span>
                    <span style="font-size:0.78rem;color:#475569;white-space:nowrap;">${getCharacterBirthPlace(c)}</span>
                </div>
            `).join('');

            infoDiv.innerHTML = t('network.eventParticipants', {
                event: eventLabel,
                count: participants.length,
                participantsLabel: participants.length === 1 ? t('network.participants.one') : t('network.participants.many'),
                cards
            });
        }

        function escapeSparqlString(text) {
            return text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        }

        function parseWktPoint(wkt) {
            const match = /^Point\(([-0-9.]+) ([-0-9.]+)\)$/i.exec(wkt || '');
            if (!match) return null;
            return {
                lon: parseFloat(match[1]),
                lat: parseFloat(match[2])
            };
        }

        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        async function fetchSparqlWithRetry(url, maxAttempts = 3) {
            let lastStatus = null;

            for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                const response = await fetch(url, {
                    headers: {
                        'Accept': 'application/sparql-results+json'
                    }
                });

                if (response.ok) return response;

                lastStatus = response.status;
                if (response.status !== 429 || attempt === maxAttempts) {
                    throw new Error(`Errore endpoint SPARQL (${response.status})`);
                }

                const retryAfter = parseInt(response.headers.get('Retry-After') || '', 10);
                const waitMs = Number.isNaN(retryAfter) ? attempt * 1500 : retryAfter * 1000;
                nextSparqlAllowedAt = Date.now() + waitMs;
                searchStatus.textContent = t('status.wikidataBusy', { seconds: Math.ceil(waitMs / 1000) });
                await sleep(waitMs);
            }

            throw new Error(`Errore endpoint SPARQL (${lastStatus || 'sconosciuto'})`);
        }

        function mapSparqlBindings(bindings) {
            const mapped = bindings
                .map(b => {
                    const coord = parseWktPoint(b.coord?.value);
                    if (!coord) return null;

                    const wikidataId = b.person?.value?.split('/').pop() || `WD-${remoteCharacterIdCounter}`;
                    const birthYear = parseInt((b.birth?.value || '').slice(0, 4), 10);
                    const deathRaw = (b.death?.value || '').slice(0, 4);
                    const deathYear = Number.isNaN(parseInt(deathRaw, 10)) ? Math.min(birthYear + 70, HISTORICAL_BOUNDS.max) : parseInt(deathRaw, 10);
                    const label = b.label?.value || wikidataId;
                    const occupation = b.occupation?.value || 'Personaggio storico';

                    if (Number.isNaN(birthYear)) return null;

                    return {
                        wikidataId,
                        name: label,
                        birth: birthYear,
                        death: deathYear,
                        type: occupation,
                        lat: coord.lat,
                        lon: coord.lon,
                        location: 'Dato da Wikidata',
                        events: ['Ricerca SPARQL Wikidata'],
                        places: ['Wikidata'],
                        description: 'Personaggio caricato online da endpoint SPARQL.'
                    };
                })
                .filter(Boolean);

            return Array.from(new Map(mapped.map(item => [item.wikidataId, item])).values());
        }

        async function searchOnlineWithApiFallback(term) {
            const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&language=it&uselang=it&type=item&format=json&origin=*&search=${encodeURIComponent(term)}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Errore API Wikidata (${response.status})`);
            }

            const data = await response.json();
            const entities = (data.search || []).slice(0, 10);
            const mapped = [];

            entities.forEach(entity => {
                const description = entity.description || '';
                const coordMatch = description.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
                const yearMatch = description.match(/(\d{3,4})/);
                const birthYear = yearMatch ? parseInt(yearMatch[1], 10) : null;

                // Fallback limitato: senza coordinate non possiamo mapparlo correttamente.
                if (!coordMatch || !birthYear) return;

                mapped.push({
                    wikidataId: entity.id,
                    name: entity.label || entity.id,
                    birth: birthYear,
                    death: Math.min(birthYear + 70, HISTORICAL_BOUNDS.max),
                    type: 'Personaggio storico',
                    lat: parseFloat(coordMatch[1]),
                    lon: parseFloat(coordMatch[2]),
                    location: 'Dato da Wikidata API',
                    events: ['Ricerca API Wikidata'],
                    places: ['Wikidata'],
                    description: entity.description || 'Personaggio caricato tramite fallback API.'
                });
            });

            return Array.from(new Map(mapped.map(item => [item.wikidataId, item])).values());
        }

        function mergeOnlineCharacters(uniqueMapped) {
            if (uniqueMapped.length === 0) {
                return { newCharacters: [], targetCharacter: null };
            }

            const existingWikidata = new Set(remoteCharacters.map(c => c.wikidataId).filter(Boolean));
            const existingIdentity = new Set(remoteCharacters.map(buildCharacterIdentityKey));
            const newCharacters = uniqueMapped
                .filter(c => {
                    if (c.wikidataId) {
                        return !existingWikidata.has(c.wikidataId);
                    }
                    return !existingIdentity.has(buildCharacterIdentityKey(c));
                })
                .map(c => ({
                    ...c,
                    id: remoteCharacterIdCounter++
                }));

            remoteCharacters = [...remoteCharacters, ...newCharacters];
            newCharacters.forEach((char) => {
                registerCharacterCities(char);
            });

            let targetCharacter = null;
            if (newCharacters.length > 0) {
                targetCharacter = newCharacters[0];
            } else {
                targetCharacter = remoteCharacters.find(c => c.wikidataId === uniqueMapped[0].wikidataId) || null;
            }

            if (targetCharacter) {
                registerCharacterCities(targetCharacter);
                selectedCharacter = targetCharacter;
                setCurrentYear(targetCharacter.birth, { syncEpoch: true });
                selectedCenter = {
                    lat: targetCharacter.lat,
                    lon: targetCharacter.lon,
                    label: targetCharacter.name
                };
                map.setView([targetCharacter.lat, targetCharacter.lon], 5);
            }

            renderCityRegistryList();
            updateVisualization();
            return { newCharacters, targetCharacter };
        }

        // ==========================================
        // FUNZIONI GLOBALI PER MODAL API KEY
        // ==========================================
        window.saveApiKey = saveApiKey;
        window.closeApiKeyModal = closeApiKeyModal;

        function validateCharacterData(data) {
            // Validazione rigorosa dei dati dall'LLM
            if (!data.name || typeof data.name !== 'string') return null;
            
            const birth = parseInt(data.birth, 10);
            const death = parseInt(data.death, 10);
            
            if (isNaN(birth) || isNaN(death) || birth > death) return null;
            if (birth < HISTORICAL_BOUNDS.min || death > HISTORICAL_BOUNDS.max) return null;
            
            const lat = parseFloat(data.lat);
            const lon = parseFloat(data.lon);
            
            if (isNaN(lat) || isNaN(lon)) return null;
            if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null; // Coordinate invalide
            
            const type = data.type && typeof data.type === 'string' ? data.type : 'Personaggio storico';
            const birthPlace = data.birth_place && typeof data.birth_place === 'string'
                ? data.birth_place
                : (data.location && typeof data.location === 'string' ? data.location : 'Sconosciuto');
            const places = Array.isArray(data.places) ? data.places.filter(p => typeof p === 'string').slice(0, 10) : [birthPlace];
            const rawCities = Array.isArray(data.cities) ? data.cities : (typeof data.cities === 'string' ? data.cities.split(',') : []);
            const cityNamesFromCities = rawCities
                .map((item) => {
                    if (typeof item === 'string') return item;
                    if (item && typeof item === 'object') return String(item.name || item.city || item.label || '');
                    return '';
                })
                .map((item) => item.trim())
                .filter(Boolean)
                .slice(0, 20);
            const cityCoordinates = mergeCityCoordinates(
                data.city_coordinates,
                data.city_coords || data.cities_with_coords || rawCities
            );
            const cities = dedupeCaseInsensitive([
                ...cityNamesFromCities,
                ...cityCoordinates.map((entry) => entry.name)
            ]).slice(0, 20);
            const events = Array.isArray(data.events) ? data.events.filter(e => typeof e === 'string').slice(0, 5) : ['Ricerca DeepSeek'];
            const description = data.description || 'Personaggio caricato tramite DeepSeek LLM.';
            
            return {
                name: data.name.substring(0, 100),
                birth,
                death,
                type: type.substring(0, 50),
                lat,
                lon,
                birth_place: birthPlace.substring(0, 50),
                places: places.length ? places : [birthPlace],
                cities: cities.length ? dedupeCaseInsensitive(cities) : extractCitiesFromBirthPlaceAndPlaces(birthPlace, places.length ? places : [birthPlace]),
                city_coordinates: cityCoordinates,
                events: events.length ? events : ['Ricerca DeepSeek'],
                description: description.substring(0, 500),
                source: 'deepseek_llm'
            };
        }

        function stripMarkdownCodeFences(rawText) {
            const text = String(rawText || '').trim();
            if (!text) return '';
            return text
                .replace(/```json\s*/gi, '')
                .replace(/```\s*/g, '')
                .trim();
        }

        function extractBalancedJsonArray(text) {
            const source = String(text || '');
            if (!source) return null;

            let start = -1;
            let depth = 0;
            let inString = false;
            let escaped = false;

            for (let i = 0; i < source.length; i += 1) {
                const ch = source[i];

                if (inString) {
                    if (escaped) {
                        escaped = false;
                    } else if (ch === '\\') {
                        escaped = true;
                    } else if (ch === '"') {
                        inString = false;
                    }
                    continue;
                }

                if (ch === '"') {
                    inString = true;
                    continue;
                }

                if (ch === '[') {
                    if (start === -1) start = i;
                    depth += 1;
                    continue;
                }

                if (ch === ']') {
                    if (start !== -1) {
                        depth -= 1;
                        if (depth === 0) {
                            return source.slice(start, i + 1);
                        }
                    }
                }
            }

            return null;
        }

        function extractCompleteObjectsFromArrayText(text) {
            const source = String(text || '');
            const arrayStart = source.indexOf('[');
            if (arrayStart === -1) return [];

            const body = source.slice(arrayStart + 1);
            const objects = [];
            let inString = false;
            let escaped = false;
            let objDepth = 0;
            let objStart = -1;

            for (let i = 0; i < body.length; i += 1) {
                const ch = body[i];

                if (inString) {
                    if (escaped) {
                        escaped = false;
                    } else if (ch === '\\') {
                        escaped = true;
                    } else if (ch === '"') {
                        inString = false;
                    }
                    continue;
                }

                if (ch === '"') {
                    inString = true;
                    continue;
                }

                if (ch === '{') {
                    if (objDepth === 0) objStart = i;
                    objDepth += 1;
                    continue;
                }

                if (ch === '}') {
                    if (objDepth > 0) {
                        objDepth -= 1;
                        if (objDepth === 0 && objStart !== -1) {
                            objects.push(body.slice(objStart, i + 1));
                            objStart = -1;
                        }
                    }
                }
            }

            return objects;
        }

        function parseDeepseekJsonArray(content) {
            const normalized = stripMarkdownCodeFences(content);
            if (!normalized) {
                return [];
            }

            const direct = normalized.trim();
            if (direct.startsWith('[') && direct.endsWith(']')) {
                return JSON.parse(direct);
            }

            const balanced = extractBalancedJsonArray(normalized);
            if (balanced) {
                return JSON.parse(balanced);
            }

            const completeObjects = extractCompleteObjectsFromArrayText(normalized);
            if (completeObjects.length > 0) {
                return JSON.parse(`[${completeObjects.join(',')}]`);
            }

            throw new Error('DeepSeek ha restituito JSON incompleto o non valido.');
        }

        function parseDeepseekJsonPayload(content) {
            const normalized = stripMarkdownCodeFences(content);
            if (!normalized) return { places: [], events: [], characters: [] };
            const direct = normalized.trim();
            if ((direct.startsWith('{') && direct.endsWith('}')) || (direct.startsWith('[') && direct.endsWith(']'))) {
                return JSON.parse(direct);
            }
            const objectStart = normalized.indexOf('{');
            const objectEnd = normalized.lastIndexOf('}');
            if (objectStart >= 0 && objectEnd > objectStart) {
                return JSON.parse(normalized.slice(objectStart, objectEnd + 1));
            }
            return parseDeepseekJsonArray(content);
        }

        function normalizeTranslatedText(value, fallback = '', maxLen = 140) {
            const text = String(value || '').trim();
            if (!text) return String(fallback || '').trim().slice(0, maxLen);
            return text.slice(0, maxLen);
        }

        function normalizeTranslatedList(value, fallback = [], maxItems = 20, maxItemLen = 90) {
            const source = Array.isArray(value)
                ? value
                : (typeof value === 'string' ? value.split(',') : []);
            const normalized = dedupeCaseInsensitive(
                source
                    .map(item => String(item || '').trim())
                    .filter(Boolean)
                    .map(item => item.slice(0, maxItemLen))
            );
            if (normalized.length > 0) return normalized.slice(0, maxItems);
            return dedupeCaseInsensitive((Array.isArray(fallback) ? fallback : []).map(item => String(item || '').trim()).filter(Boolean)).slice(0, maxItems);
        }

        function normalizeTranslatedKbPayload(payload, fallback) {
            const out = {};

            SUPPORTED_LANGUAGES.forEach((lang) => {
                const source = payload?.[lang] && typeof payload[lang] === 'object' ? payload[lang] : {};
                out[lang] = {
                    name: normalizeTranslatedText(source.name, fallback.name, 100),
                    type: normalizeTranslatedText(source.type, fallback.type, 60),
                    nation: normalizeTranslatedText(source.nation, fallback.nation, 60),
                    description: normalizeTranslatedText(source.description, fallback.description, 700),
                    birth_place: normalizeTranslatedText(source.birth_place, fallback.birth_place, 90),
                    cities: normalizeTranslatedList(source.cities, fallback.cities, 20, 90),
                    places: normalizeTranslatedList(source.places, fallback.places, 12, 90),
                    events: normalizeTranslatedList(source.events, fallback.events, 8, 120)
                };
            });

            return out;
        }

        async function translateKbEditorContent(payload) {
            if (!deepseekApiKey) return null;

            const systemPrompt = 'You are a historical multilingual translation engine. Return only valid JSON.';
            const userPrompt = `Translate this historical character payload into Italian (it), English (en), and Russian (ru), preserving historical names and context.

Input payload:
${JSON.stringify(payload, null, 2)}

Output JSON schema exactly:
{
  "it": {
    "name": "",
    "type": "",
    "nation": "",
    "description": "",
    "birth_place": "",
    "cities": [""],
    "places": [""],
    "events": [""]
  },
  "en": {
    "name": "",
    "type": "",
    "nation": "",
    "description": "",
    "birth_place": "",
    "cities": [""],
    "places": [""],
    "events": [""]
  },
  "ru": {
    "name": "",
    "type": "",
    "nation": "",
    "description": "",
    "birth_place": "",
    "cities": [""],
    "places": [""],
    "events": [""]
  }
}

Rules:
- Return only JSON, no markdown.
- Keep list semantics and order where possible.
- Do not invent extra entries.`;

            const response = await fetch('https://api.deepseek.com/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${deepseekApiKey}`
                },
                body: JSON.stringify({
                    model: 'deepseek-chat',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: userPrompt }
                    ],
                    temperature: 0,
                    max_tokens: 2200,
                    response_format: { type: 'text' }
                })
            });

            if (response.status === 401) {
                localStorage.removeItem('deepseek_api_key');
                deepseekApiKey = null;
                updateApiStatus(false);
                throw new Error(t('search.apiUnauthorized'));
            }

            if (!response.ok) {
                throw new Error(`DeepSeek API error: ${response.status}`);
            }

            const data = await response.json();
            const content = data?.choices?.[0]?.message?.content || '';
            const parsed = parseDeepseekJsonPayload(content);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
                throw new Error(t('search.invalidJson'));
            }

            return normalizeTranslatedKbPayload(parsed, payload);
        }

        async function searchOnlineWithSparql(term) {
            const cleaned = term.trim();
            if (!cleaned) {
                searchStatus.textContent = t('search.enterName');
                return;
            }

            if (!deepseekApiKey) {
                searchStatus.textContent = t('search.apiMissing');
                return;
            }

            if (isSearchRunning) {
                searchStatus.textContent = t('search.running');
                return;
            }

            // Controlla cache locale (localStorage)
            const cacheKey = cleaned.toLowerCase();
            const cachedLocally = getLocalCache(cacheKey);
            if (cachedLocally) {
                const { newCharacters } = mergeOnlineCharacters(getCharactersFromCachePayload(cachedLocally));
                const cacheSize = getCacheSize();
                searchStatus.textContent = t('search.fromCache', { count: newCharacters.length, size: cacheSize });
                return;
            }

            isSearchRunning = true;
            searchBtn.disabled = true;
            searchStatus.textContent = t('search.runningWithTerm', { term: cleaned });

            try {
                                const requestedLimit = parseRequestedResultLimit(cleaned);
                const systemPrompt = `Sei un esperto di storia. Restituisci solo JSON valido UTF-8 nello schema richiesto.`;
                
                                const userPrompt = `Interpreta questa query di ricerca storica: "${cleaned}".

                Restituisci al massimo ${requestedLimit} personaggi storici reali che soddisfano i criteri della query. Se la query sembra riferirsi a una sola persona, restituisci un solo risultato; se la query richiede un insieme di persone (per luogo, intervallo cronologico, ruolo, evento), restituisci i migliori risultati coerenti.

Fornisci i dati in questo formato JSON esatto:
{
  "places": [{
    "id": "place_moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "type": "city",
    "labels": {
      "it": { "name": "Mosca" },
      "en": { "name": "Moscow" },
      "ru": { "name": "Москва" }
    }
  }],
  "events": [{
    "id": "event_october_revolution",
    "year": 1917,
    "placeId": "place_saint_petersburg",
    "labels": {
      "it": { "name": "Rivoluzione d'Ottobre", "description": "..." },
      "en": { "name": "October Revolution", "description": "..." },
      "ru": { "name": "Октябрьская революция", "description": "..." }
    }
  }],
  "characters": [{
    "id": "char_vladimir_lenin_1870",
    "birth": 1870,
    "death": 1924,
    "birthPlaceId": "place_simbirsk",
    "mainPlaceId": "place_moscow",
    "placeIds": ["place_moscow", "place_saint_petersburg"],
    "eventIds": ["event_october_revolution"],
    "labels": {
      "it": { "name": "Vladimir Lenin", "type": "Rivoluzionario e politico", "description": "...", "nation": "Russia" },
      "en": { "name": "Vladimir Lenin", "type": "Revolutionary and politician", "description": "...", "nation": "Russia" },
      "ru": { "name": "Владимир Ленин", "type": "Революционер и политик", "description": "...", "nation": "Россия" }
    }
  }]
}

Requisiti:
- Usa schemaVersion logico 2: entita separate places, events, characters
- Lingue obbligatorie nei labels: it, en, ru
- Gli ID devono essere ASCII lowercase snake_case e non tradotti
- Ogni birthPlaceId/mainPlaceId/placeIds/eventIds deve riferirsi a ID presenti in places/events
- Usa coordinate geografiche valide per tutti i luoghi (lat: -90 a 90, lon: -180 a 180)
- Anni tra 500 e 2026
- Rispetta i filtri presenti nella query: luogo, intervallo anni, numero massimo, ruolo, area geografica
- Non restituire piÃ¹ di ${requestedLimit} risultati
- Se non conosci risultati, restituisci {"places":[],"events":[],"characters":[]}
- RESTITUISCI SOLO IL JSON VALIDO, NIENTE ALTRO`;

                const response = await fetch('https://api.deepseek.com/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${deepseekApiKey}`
                    },
                    body: JSON.stringify({
                        model: 'deepseek-chat',
                        messages: [
                            { role: 'system', content: systemPrompt },
                            { role: 'user', content: userPrompt }
                        ],
                        temperature: 0.3,
                        max_tokens: 5000,
                        response_format: { type: 'text' }
                    })
                });

                if (response.status === 401) {
                    searchStatus.textContent = t('search.apiUnauthorized');
                    localStorage.removeItem('deepseek_api_key');
                    deepseekApiKey = null;
                    updateApiStatus(false);
                    return;
                }

                if (!response.ok) {
                    throw new Error(`DeepSeek API error: ${response.status}`);
                }

                const data = await response.json();
                const content = data.choices?.[0]?.message?.content || '';
                
                if (!content) {
                    searchStatus.textContent = t('search.emptyResponse');
                    return;
                }

                let parsed;
                try {
                    parsed = parseDeepseekJsonPayload(content);
                } catch (parseError) {
                    console.warn('DeepSeek JSON parse warning:', parseError);
                    searchStatus.textContent = t('search.invalidJson');
                    return;
                }

                if (!parsed || typeof parsed !== 'object') {
                    searchStatus.textContent = t('search.invalidFormat');
                    return;
                }

                // Valida e filtra i dati
                const normalizedPayload = normalizeKbV2Payload(parsed);
                const validated = normalizedPayload.characters;

                if (validated.length === 0) {
                    searchStatus.textContent = t('search.noValidResults');
                    return;
                }

                const review = buildSearchReview(validated, cacheKey, cleaned);
                openSearchReviewModal(review);
                searchStatus.textContent = t('search.previewReady', { count: review.results.length });

            } catch (error) {
                console.error('DeepSeek search error:', error);
                searchStatus.textContent = t('search.error', { message: error.message });
            } finally {
                isSearchRunning = false;
                searchBtn.disabled = false;
            }
        }

        addCharacterForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const name = document.getElementById('newName').value.trim();
            const type = document.getElementById('newType').value.trim();
            const birth = parseInt(document.getElementById('newBirth').value, 10);
            const death = parseInt(document.getElementById('newDeath').value, 10);
            const lat = parseFloat(document.getElementById('newLat').value);
            const lon = parseFloat(document.getElementById('newLon').value);
            const birthPlace = document.getElementById('newBirthPlace').value.trim();
            const extraCities = document.getElementById('newCities').value
                .split(',')
                .map(p => p.trim())
                .filter(Boolean);
            const events = document.getElementById('newEvents').value
                .split(',')
                .map(e => e.trim())
                .filter(Boolean);
            const description = document.getElementById('newDescription').value.trim() || 'Personaggio inserito manualmente.';

            if (!name || !type || !birthPlace) {
                addFeedback.textContent = t('feedback.manual.missingRequired');
                return;
            }

            if (Number.isNaN(birth) || Number.isNaN(death) || birth > death) {
                addFeedback.textContent = t('feedback.manual.invalidYears');
                return;
            }

            if (Number.isNaN(lat) || Number.isNaN(lon)) {
                addFeedback.textContent = t('feedback.manual.invalidCoordinates');
                return;
            }

            const normalizedCities = dedupeCaseInsensitive([birthPlace, ...extraCities]).filter(isLikelyCityCandidate);
            const newCharacter = {
                id: Date.now(),
                name,
                birth,
                death,
                type,
                lat,
                lon,
                birth_place: birthPlace,
                events: events.length ? events : ['Evento non specificato'],
                places: [birthPlace],
                cities: normalizedCities.length ? normalizedCities : [birthPlace],
                description
            };

            medievalData.characters.push(newCharacter);
            setCurrentYear(birth, { syncEpoch: true });
            selectedCharacter = newCharacter;
            selectedCenter = { lat, lon, label: name };
            updateVisualization();
            createNetworkGraph(newCharacter);

            addCharacterForm.reset();
            addFeedback.textContent = t('feedback.manual.added', { name });
            searchStatus.textContent = t('status.manualAdded', { name });
        });

        function buildStructuredSearchQuery() {
            const count = Number.parseInt(structuredCountInput.value, 10);
            const startYear = Number.parseInt(structuredStartYearInput.value, 10);
            const endYear = Number.parseInt(structuredEndYearInput.value, 10);
            const place = structuredPlaceInput.value.trim();

            if (Number.isNaN(count) || count < 1) {
                searchStatus.textContent = t('feedback.structured.invalidCount');
                return null;
            }

            if (!Number.isNaN(startYear) && !Number.isNaN(endYear) && startYear > endYear) {
                searchStatus.textContent = t('feedback.structured.invalidPeriod');
                return null;
            }

            const parts = [`max ${Math.min(count, 10)} personaggi storici`];

            if (place) {
                parts.push(`vissuti a ${place}`);
            }

            if (!Number.isNaN(startYear) && !Number.isNaN(endYear)) {
                parts.push(`tra il ${startYear} e il ${endYear}`);
            } else if (!Number.isNaN(startYear)) {
                parts.push(`dal ${startYear}`);
            } else if (!Number.isNaN(endYear)) {
                parts.push(`fino al ${endYear}`);
            }

            return parts.join(' ');
        }

        structuredSearchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const query = buildStructuredSearchQuery();
            if (!query) return;
            searchInput.value = query;
            searchOnlineWithSparql(query);
        });

        searchBtn.addEventListener('click', () => {
            searchOnlineWithSparql(searchInput.value);
        });

        confirmSearchReviewBtn.addEventListener('click', () => {
            applyReviewedSearchResults();
        });

        searchReviewList.addEventListener('change', () => {
            if (pendingSearchReview) {
                updateSearchReviewSummary(pendingSearchReview);
            }
        });

        cancelSearchReviewBtn.addEventListener('click', () => {
            closeSearchReviewModal();
            searchStatus.textContent = t('status.reviewCancelled');
        });

        toggleKbEditorDrawerBtn.addEventListener('click', () => {
            if (kbEditorDrawer.classList.contains('open')) {
                closeKbEditorDrawer();
                return;
            }
            openKbEditorDrawer();
        });

        closeKbEditorDrawerBtn.addEventListener('click', () => {
            closeKbEditorDrawer();
        });

        kbEditorBackdrop.addEventListener('click', () => {
            closeKbEditorDrawer();
        });

        kbEditorUnlockBtn.addEventListener('click', () => {
            const inserted = kbEditorPasswordInput.value;
            if (inserted !== KB_EDITOR_PASSWORD) {
                setKbEditorAuthState(false);
                kbEditorFeedback.textContent = t('feedback.kb.invalidPassword');
                return;
            }

            setKbEditorAuthState(true);
            kbEditorPasswordInput.value = '';
            kbEditorFeedback.textContent = t('feedback.kb.accessGranted');
        });

        kbEditorLockBtn.addEventListener('click', () => {
            setKbEditorAuthState(false);
            kbEditorFeedback.textContent = t('feedback.kb.locked');
        });

        kbEditorPasswordInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                kbEditorUnlockBtn.click();
            }
        });

        kbEditorSearchInput.addEventListener('input', () => {
            refreshKbEditorList();
        });

        kbEditorList.addEventListener('click', (event) => {
            const button = event.target.closest('.kb-list-item');
            if (!button) return;
            const itemId = button.dataset.id;
            if (!itemId) return;
            kbEditorSelectedId = itemId;
            refreshKbEditorList();
        });

        kbEditorSaveBtn.addEventListener('click', () => {
            saveKbEditorChanges();
        });

        kbEditorExportBtn.addEventListener('click', () => {
            exportKbEditorSnapshot();
        });

        toggleUtilityDrawerBtn.addEventListener('click', () => {
            if (utilityDrawer.classList.contains('open')) {
                closeUtilityDrawer();
                return;
            }
            openUtilityDrawer();
        });

        closeUtilityDrawerBtn.addEventListener('click', () => {
            closeUtilityDrawer();
        });

        utilityBackdrop.addEventListener('click', () => {
            closeUtilityDrawer();
        });

        toggleEnrichmentDrawerBtn.addEventListener('click', () => {
            if (enrichmentDrawer.classList.contains('open')) {
                closeEnrichmentDrawer();
                return;
            }
            openEnrichmentDrawer();
        });

        closeEnrichmentDrawerBtn.addEventListener('click', () => {
            closeEnrichmentDrawer();
        });

        enrichmentBackdrop.addEventListener('click', () => {
            closeEnrichmentDrawer();
        });

        expandNetworkBtn.addEventListener('click', () => {
            openNetworkPopup();
        });

        closeNetworkPopupBtn.addEventListener('click', () => {
            closeNetworkPopup();
        });

        networkPopupModal.addEventListener('click', (event) => {
            if (event.target === networkPopupModal) {
                closeNetworkPopup();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && utilityDrawer.classList.contains('open')) {
                closeUtilityDrawer();
            }
            if (event.key === 'Escape' && enrichmentDrawer.classList.contains('open')) {
                closeEnrichmentDrawer();
            }
            if (event.key === 'Escape' && kbEditorDrawer.classList.contains('open')) {
                closeKbEditorDrawer();
            }
            if (event.key === 'Escape' && networkPopupModal.classList.contains('active')) {
                closeNetworkPopup();
            }
        });

        searchInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                searchOnlineWithSparql(searchInput.value);
            }
        });

        // ==========================================
        // INIZIALIZZAZIONE
        // ==========================================

        /**
         * Carica automaticamente all'avvio tutti i risultati DeepSeek salvati in cache
         * nel localStorage (chiavi cache_*), in modo che le connessioni tra personaggi
         * siano disponibili anche dopo un reload della pagina.
         */
        function autoLoadCacheToRemote() {
            const cacheQueryKeys = getManagedCacheKeys()
                .filter(key => key.startsWith('cache_'))
                .map(key => key.slice('cache_'.length));

            if (cacheQueryKeys.length === 0) return 0;

            const existingKeys = new Set(
                [...medievalData.characters, ...remoteCharacters]
                    .map(c => buildCharacterIdentityKey(c))
            );

            let totalInserted = 0;

            cacheQueryKeys.forEach(queryKey => {
                const payload = getLocalCache(queryKey);
                const cachedCharacters = getCharactersFromCachePayload(payload);
                if (!Array.isArray(cachedCharacters) || cachedCharacters.length === 0) return;

                cachedCharacters.forEach(char => {
                    if (!char || typeof char !== 'object') return;
                    const name = getCharacterName(char);
                    const birth = Number.parseInt(char.birth, 10);
                    const death = Number.parseInt(char.death, 10);
                    const lat = Number.parseFloat(char.lat);
                    const lon = Number.parseFloat(char.lon);

                    if (!name || Number.isNaN(birth) || Number.isNaN(death) || Number.isNaN(lat) || Number.isNaN(lon)) return;
                    if (birth > death || Math.abs(lat) > 90 || Math.abs(lon) > 180) return;

                    const dedupKey = buildCharacterIdentityKey(char);
                    if (existingKeys.has(dedupKey)) return;
                    existingKeys.add(dedupKey);

                    remoteCharacters.push(enrichCharacterWithCities({
                        ...char,
                        id: remoteCharacterIdCounter++,
                        birth,
                        death,
                        lat,
                        lon,
                        type: String(char.type || 'Personaggio storico'),
                        birth_place: String(char.birth_place || char.location || 'Sconosciuto'),
                        places: Array.isArray(char.places) ? char.places : [],
                        events: Array.isArray(char.events) ? char.events : [],
                        cities: Array.isArray(char.cities) ? char.cities : [],
                        description: String(char.description || ''),
                        nation: String(char.nation || 'Sconosciuta'),
                        source: String(char.source || 'cache-autoload')
                    }));
                    registerCharacterCities(remoteCharacters[remoteCharacters.length - 1]);
                    totalInserted++;
                });
            });

            if (totalInserted > 0) {
                renderCityRegistryList();
            }

            return totalInserted;
        }

        async function initializeApp() {
            // Inizializza API key dal localStorage
            initializeApiKey();
            updateApiStatus(!!deepseekApiKey);
            setKbEditorAuthState(localStorage.getItem(KB_EDITOR_AUTH_STORAGE_KEY) === '1');
            applyTranslations();
            configureYearSliderForEpoch();
            initializeCityRegistry();

            const seedLoad = await loadSeedCharacters();
            if (seedLoad.loaded > 0) {
                searchStatus.textContent = t('status.seedLoaded', {
                    count: seedLoad.loaded,
                    source: seedLoad.source
                });
            }

            // Ripristina automaticamente tutti i risultati DeepSeek salvati in cache
            // (chiavi cache_*) in remoteCharacters, cosÃ¬ le connessioni di rete
            // sopravvivono al reload della pagina.
            const cacheAutoLoaded = autoLoadCacheToRemote();
            if (cacheAutoLoaded > 0) {
                searchStatus.textContent += ` + ${cacheAutoLoaded} da cache ricerche precedenti.`;
            }

            // Stato iniziale stabile: seleziona subito un personaggio demo, senza doppio render.
            const defaultCharacter = getAllCharacters().find(c => c.name && c.name.toLowerCase().includes('federico ii'));
            if (defaultCharacter) {
                setCurrentYear(defaultCharacter.birth, { syncEpoch: true });
                selectCharacter(defaultCharacter);
                return;
            }

            updateVisualization();

        }

        initializeApp();

        // ==========================================
        // SIDEBAR RIDIMENSIONABILE
        // ==========================================
        (function() {
            const handle   = document.getElementById('resizeHandle');
            const sidebar  = document.querySelector('.sidebar');
            let startX, startWidth;

            handle.addEventListener('mousedown', function(e) {
                startX     = e.clientX;
                startWidth = parseInt(getComputedStyle(sidebar).width, 10);
                handle.classList.add('dragging');
                document.body.style.userSelect = 'none';
                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup',   onMouseUp);
                e.preventDefault();
            });

            function onMouseMove(e) {
                // Sidebar Ã¨ a destra: muovere il handle verso sinistra la allarga
                const delta    = startX - e.clientX;
                const newWidth = Math.min(720, Math.max(180, startWidth + delta));
                sidebar.style.width = newWidth + 'px';
                // Notifica Leaflet che il contenitore ha cambiato dimensione
                if (map && typeof map.invalidateSize === 'function') map.invalidateSize();
            }

            function onMouseUp() {
                handle.classList.remove('dragging');
                document.body.style.userSelect = '';
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup',   onMouseUp);
                if (map && typeof map.invalidateSize === 'function') map.invalidateSize();
            }
        })();

        // ==========================================
        // FUNZIONI PER ESPANSIONE FUTURA
        // ==========================================
        
        /*
        // ESPANSIONE 1: Query SPARQL a Wikidata
        async function loadFromWikidata() {
            const query = `
                SELECT ?person ?personLabel ?birth ?death ?coord ?occupation
                WHERE {
                  ?person wdt:P31 wd:Q5;
                          wdt:P569 ?birth;
                          wdt:P570 ?death.
                  OPTIONAL { ?person wdt:P625 ?coord. }
                  OPTIONAL { ?person wdt:P106 ?occupation. }
                  SERVICE wikibase:label { bd:serviceParam wikibase:language "it,en". }
                  FILTER(YEAR(?birth) >= 500 && YEAR(?death) <= 1500)
                }
                LIMIT 100
            `;
            const url = `https://query.wikidata.org/sparql?query=${encodeURIComponent(query)}`;
            const response = await fetch(url, {
                headers: { 'Accept': 'application/sparql-results+json' }
            });
            const data = await response.json();
            // Converti dati Wikidata nel formato dell'app
        }
        
        // ESPANSIONE 2: Aggiunta nuovi dati via form
        function addNewCharacter(formData) {
            // Validazione dati
            // Salvataggio in localStorage o backend
            // Aggiornamento visualizzazione
            medievalData.characters.push({
                id: Date.now(),
                name: formData.name,
                birth: parseInt(formData.birth),
                death: parseInt(formData.death),
                type: formData.type,
                lat: parseFloat(formData.lat),
                lon: parseFloat(formData.lon),
                birth_place: formData.birth_place,
                events: formData.events.split(',').map(e => e.trim()),
                places: formData.places.split(',').map(p => p.trim()),
                description: formData.description
            });
            updateVisualization();
        }
        
        // ESPANSIONE 3: Timeline storica interattiva
        function createTimeline() {
            // Usare library come vis-timeline o d3-timeline
            // Mostrare eventi in ordine cronologico
            // Collegare eventi a personaggi e luoghi
        }
        
        // ESPANSIONE 4: Analisi di rete avanzata
        function calculateNetworkMetrics() {
            // Betweenness centrality
            // Degree centrality
            // Clustering coefficient
            // Identificare "hub" culturali (luoghi con piÃ¹ connessioni)
        }
        
        // ESPANSIONE 5: Esportazione dati
        function exportToGeoJSON() {
            // Esporta personaggi e luoghi in formato GeoJSON
            // Per uso in QGIS o altri software GIS
        }
        
        // ESPANSIONE 6: Ricerca full-text
        function setupSearch() {
            // Implementare ricerca per nome, luogo, evento
            // Usare library come Fuse.js per fuzzy search
        }
        */
