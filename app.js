// ==========================================
        // DATI MEDIOEVALI (MOCK DATA)
        // ==========================================
        // NOTA PER ESPANSIONE: Sostituire con query SPARQL a Wikidata
        // Esempio: https://query.wikidata.org/#SELECT%20%3Fperson%20%3FpersonLabel%20%3Fbirth%20%3Fdeath%20%3Fcoord%0AWHERE%20%7B%0A%20%20%3Fperson%20wdt%3AP31%20wd%3AQ5%3B%0A%20%20%20%20%20%20%20%20wdt%3AP569%20%3Fbirth%3B%0A%20%20%20%20%20%20%20%20wdt%3AP570%20%3Fdeath.%0A%20%20OPTIONAL%20%7B%20%3Fperson%20wdt%3AP625%20%3Fcoord.%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22%5BAUTO_LANGUAGE%5D%2Cit%2Cen%22.%20%7D%0A%20%20FILTER(YEAR(%3Fbirth)%20%3E%3D%20500%20%26%26%20YEAR(%3Fdeath)%20%3C%3D%201500)%0A%7D%0ALIMIT%20100
        
        const medievalData = {
            characters: [],
            cityRegistry: new Map(),
            
            places: [
                { name: "Roma", lat: 41.9028, lon: 12.4964, type: "Capitale Papale" },
                { name: "Costantinopoli", lat: 41.0082, lon: 28.9784, type: "Capitale Bizantina" },
                { name: "Parigi", lat: 48.8566, lon: 2.3522, type: "Centro Culturale" },
                { name: "Londra", lat: 51.5074, lon: -0.1278, type: "Capitale Reale" },
                { name: "Venezia", lat: 45.4408, lon: 12.3155, type: "Repubblica Marinara" },
                { name: "Firenze", lat: 43.7696, lon: 11.2558, type: "Comune" },
                { name: "Napoli", lat: 40.8518, lon: 14.2681, type: "Capitale Regno" },
                { name: "Baghdad", lat: 33.3152, lon: 44.3661, type: "Centro Culturale Islamico" },
                { name: "Gerusalemme", lat: 31.7683, lon: 35.2137, type: "CittÃ  Santa" },
                { name: "Aquisgrana", lat: 50.7753, lon: 6.0839, type: "Capitale Imperiale" },
                { name: "Palermo", lat: 38.1157, lon: 13.3615, type: "Capitale Normanna" },
                { name: "Cordova", lat: 37.8882, lon: -4.7794, type: "Centro Culturale Islamico" }
            ],
            
            events: [
                { name: "Incoronazione Imperiale", year: 800, location: "Roma" },
                { name: "Battaglia di Hastings", year: 1066, location: "Inghilterra" },
                { name: "Prima Crociata", year: 1096, location: "Gerusalemme" },
                { name: "Nascita UniversitÃ  di Bologna", year: 1088, location: "Bologna" },
                { name: "Magna Carta", year: 1215, location: "Inghilterra" },
                { name: "Sesta Crociata", year: 1228, location: "Gerusalemme" },
                { name: "Nascita UniversitÃ  di Parigi", year: 1150, location: "Parigi" },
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
            yearDisplay.textContent = `${currentYear} d.C.`;
        }

        function configureYearSliderForEpoch() {
            const epoch = getCurrentEpoch();
            yearSlider.min = String(epoch.min);
            yearSlider.max = String(epoch.max);
            yearSlider.step = String(epoch.step);

            if (selectedEpochKey === 'all') {
                yearSlider.disabled = true;
                yearDisplay.textContent = `${HISTORICAL_BOUNDS.min}-${HISTORICAL_BOUNDS.max}`;
                epochBadge.textContent = `${epoch.label} | filtro annuale disattivato`;
                return;
            }

            yearSlider.disabled = false;
            currentYear = Math.max(epoch.min, Math.min(epoch.max, currentYear));
            yearSlider.value = String(currentYear);
            updateYearDisplay();
            epochBadge.textContent = `${epoch.label} | passo ${epoch.step} anni`;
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
            return normalized ? normalized.toLowerCase() : '';
        }

        function hasValidCoordinates(lat, lon) {
            return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
        }

        function upsertCityRegistryEntry(name, lat, lon, options = {}) {
            const normalizedName = normalizeCityName(name);
            const key = toCityKey(normalizedName);
            if (!key || !hasValidCoordinates(lat, lon)) return false;

            const overwrite = options.overwrite === true;
            const estimated = options.estimated === true;
            const source = typeof options.source === 'string' && options.source.trim() ? options.source.trim() : 'unknown';
            const existing = medievalData.cityRegistry.get(key);

            if (!overwrite && existing) {
                // Promuovi una coordinata stimata a verificata quando disponibile.
                if (existing.estimated === true && estimated === false) {
                    medievalData.cityRegistry.set(key, {
                        name: normalizedName,
                        lat: Number.parseFloat(lat),
                        lon: Number.parseFloat(lon),
                        estimated,
                        source
                    });
                    return true;
                }
                return false;
            }

            medievalData.cityRegistry.set(key, {
                name: normalizedName,
                lat: Number.parseFloat(lat),
                lon: Number.parseFloat(lon),
                estimated,
                source
            });
            return true;
        }

        function getCityCoordinates(cityName) {
            const key = toCityKey(cityName);
            if (!key) return null;
            return medievalData.cityRegistry.get(key) || null;
        }

        function getCityRegistryEntries() {
            return Array.from(medievalData.cityRegistry.values())
                .sort((left, right) => left.name.localeCompare(right.name, 'it', { sensitivity: 'base' }));
        }

        function registerCharacterCities(char) {
            if (!char || typeof char !== 'object') return 0;

            const lat = Number.parseFloat(char.lat);
            const lon = Number.parseFloat(char.lon);
            if (!hasValidCoordinates(lat, lon)) return 0;

            const birthPlace = getCharacterBirthPlace(char);
            const birthPlaceKey = toCityKey(birthPlace);

            const candidates = dedupeCaseInsensitive([
                birthPlace,
                ...(Array.isArray(char.cities) ? char.cities : [])
            ]);

            let inserted = 0;
            candidates.forEach((cityName) => {
                const cityKey = toCityKey(cityName);
                const isBirthPlace = cityKey && cityKey === birthPlaceKey;
                if (upsertCityRegistryEntry(cityName, lat, lon, {
                    estimated: !isBirthPlace,
                    source: isBirthPlace ? 'birth-place' : 'character-proxy'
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
                    source: 'seed-place'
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
            cityRegistryStatus.textContent = `${entries.length} citta registrate (${verifiedCount} verificate, ${estimatedCount} stimate).`;

            if (entries.length === 0) {
                cityRegistryList.innerHTML = '<div class="city-registry-row"><span class="city-registry-name">Nessuna citta disponibile</span><span class="city-registry-coords">-</span></div>';
                return;
            }

            cityRegistryList.innerHTML = '';
            const fragment = document.createDocumentFragment();

            entries.forEach((entry) => {
                const row = document.createElement('div');
                row.className = 'city-registry-row';

                const nameEl = document.createElement('span');
                nameEl.className = 'city-registry-name';
                nameEl.textContent = entry.name;

                const badgeEl = document.createElement('span');
                badgeEl.className = `city-registry-badge ${entry.estimated === true ? 'estimated' : 'verified'}`;
                badgeEl.textContent = entry.estimated === true ? 'stimata' : 'verificata';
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
            if (/^[a-zÃ -Ã¶Ã¸-Ã¿]/.test(text)) return false;

            const banned = [
                'fondata', 'capitale', 'controllata', 'luogo', 'regione', 'attuale',
                'processo', 'concilio', 'serbatoio', 'sala', 'centro', 'dove', 'include',
                'storica', 'principato', 'palazzo', 'castello', 'basilica', 'cattedrale',
                'abbazia', 'convento', 'universita', 'universitÃ ', 'tempio', 'moschea',
                'chiesa', 'monastero', 'biblioteca', 'torre', 'ponte', 'fortezza',
                'campo', 'battaglia', 'isola'
            ];

            const lower = text.toLowerCase();
            return !banned.some(token => lower.includes(token));
        }

        function getCharacterBirthPlace(char) {
            if (!char || typeof char !== 'object') return 'Sconosciuto';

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

            return 'Sconosciuto';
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
                        const regex = new RegExp(`(^|[^A-Za-zÃ€-Ã–Ã˜-Ã¶Ã¸-Ã¿])${escaped}([^A-Za-zÃ€-Ã–Ã˜-Ã¶Ã¸-Ã¿]|$)`, 'i');
                        return regex.test(value);
                    });
                    if (matchedKnown.length > 0) {
                        candidates.push(...matchedKnown);
                        return;
                    }

                    if (isLikelyCityCandidate(value) && /^[A-ZÃ€-Ã–Ã˜-Ã][A-Za-zÃ€-Ã–Ã˜-Ã¶Ã¸-Ã¿'\- ]+$/.test(value) && value.split(/\s+/).length === 1) {
                        candidates.push(value);
                    }
                });
            }

            return dedupeCaseInsensitive(candidates.filter(isLikelyCityCandidate)).slice(0, 20);
        }

        function getCharacterCities(char) {
            if (!char || typeof char !== 'object') return [];

            if (Array.isArray(char.cities) && char.cities.length > 0) {
                const sanitized = dedupeCaseInsensitive(char.cities).filter(isLikelyCityCandidate);
                if (sanitized.length > 0) return sanitized;
            }

            if (typeof char.cities === 'string' && char.cities.trim()) {
                const fromString = char.cities.split(',').map(item => item.trim()).filter(Boolean);
                const sanitized = dedupeCaseInsensitive(fromString).filter(isLikelyCityCandidate);
                if (sanitized.length > 0) return sanitized;
            }

            return extractCitiesFromBirthPlaceAndPlaces(getCharacterBirthPlace(char), char.places, getKnownCitiesUniverse());
        }

        function enrichCharacterWithCities(char) {
            if (!char || typeof char !== 'object') return char;
            const birthPlace = getCharacterBirthPlace(char);
            return {
                ...char,
                birth_place: birthPlace,
                cities: getCharacterCities(char)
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
                apiKeyInput.placeholder = '(API Key giÃ  salvata, lascia vuoto per non cambiarla)';
            }
        }

        function closeApiKeyModal() {
            apiKeyModal.classList.remove('active');
        }

        function saveApiKey() {
            const key = apiKeyInput.value.trim();
            if (!key && !deepseekApiKey) {
                apiStatus.textContent = 'âŒ Inserisci una API Key valida';
                apiStatus.className = 'api-status disconnected';
                return;
            }
            if (key) {
                localStorage.setItem('deepseek_api_key', key);
                deepseekApiKey = key;
            }
            updateApiStatus(true);
            closeApiKeyModal();
            searchStatus.textContent = 'âœ“ API Key configurata correttamente';
        }

        function updateApiStatus(connected) {
            if (connected && deepseekApiKey) {
                apiStatus.textContent = 'âœ“ API Key configurata';
                apiStatus.className = 'api-status connected';
            } else {
                apiStatus.textContent = 'âŒ API Key non configurata';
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

        function buildCharacterIdentityKey(char) {
            return `${String(char?.name || '').toLowerCase()}|${Number.parseInt(char?.birth, 10)}|${Number.parseInt(char?.death, 10)}`;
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
                source: pickPreferredText(base?.source, incoming?.source, 'deepseek_llm')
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
            const match = text.match(/(?:al massimo|max(?:imum)?|fino a|non piÃ¹ di)\s*(\d{1,2})/i)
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
                kbEditorAuthStatus.textContent = 'Stato: sbloccato';
                refreshKbEditorList();
                return;
            }

            localStorage.removeItem(KB_EDITOR_AUTH_STORAGE_KEY);
            kbEditorMain.classList.remove('unlocked');
            kbEditorMain.setAttribute('aria-hidden', 'true');
            kbEditorAuthStatus.textContent = 'Stato: bloccato';
            kbEditorSelectedId = null;
            kbEditorList.innerHTML = '';
            kbEditorListStatus.textContent = 'Area protetta';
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
                kbEditorFeedback.textContent = 'Entry non trovata: potrebbe essere stata rimossa.';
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

            kbEditorListStatus.textContent = `${filtered.length} entry visibili su ${all.length}`;

            if (filtered.length === 0) {
                kbEditorList.innerHTML = '<div class="kb-list-status">Nessuna entry trovata.</div>';
                clearKbEditorForm();
                return;
            }

            if (!filtered.some(char => Number.parseInt(char.id, 10) === Number.parseInt(kbEditorSelectedId, 10))) {
                kbEditorSelectedId = filtered[0].id;
            }

            kbEditorList.innerHTML = filtered.map((char) => {
                const activeClass = Number.parseInt(char.id, 10) === Number.parseInt(kbEditorSelectedId, 10) ? 'active' : '';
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

        function saveKbEditorChanges() {
            if (!kbEditorAuthenticated) {
                kbEditorFeedback.textContent = 'Area protetta: sblocca prima di salvare.';
                return;
            }

            const target = findCharacterReferenceById(kbFieldId.value);
            if (!target) {
                kbEditorFeedback.textContent = 'Entry non trovata, impossibile salvare.';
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
                kbEditorFeedback.textContent = 'Compila almeno nome, tipo e luogo di nascita.';
                return;
            }

            if (Number.isNaN(birth) || Number.isNaN(death) || birth > death) {
                kbEditorFeedback.textContent = 'Anni non validi: controlla nascita e morte.';
                return;
            }

            if (Number.isNaN(lat) || Number.isNaN(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
                kbEditorFeedback.textContent = 'Coordinate non valide.';
                return;
            }

            target.name = name;
            target.type = type;
            target.birth = birth;
            target.death = death;
            target.lat = lat;
            target.lon = lon;
            target.birth_place = birthPlace;
            target.nation = nation || target.nation || 'Sconosciuta';
            target.cities = cities.length > 0 ? cities : [];
            target.places = places.length > 0 ? places : [];
            target.events = events.length > 0 ? events : [];
            target.description = description || 'Descrizione non disponibile.';
            const newCitiesRegistered = registerCharacterCities(target);
            renderCityRegistryList();

            if (selectedCharacter && Number.parseInt(selectedCharacter.id, 10) === Number.parseInt(target.id, 10)) {
                selectedCharacter = target;
                selectedCenter = { lat: target.lat, lon: target.lon, label: target.name };
            }

            updateVisualization();
            refreshKbEditorList();
            createNetworkGraph(target);
            kbEditorFeedback.textContent = `Salvato: ${target.name}.`;
            searchStatus.textContent = `Entry aggiornata nell'Editor KB: ${target.name}. City registry +${newCitiesRegistered} nuove citta.`;
        }

        function exportKbEditorSnapshot() {
            if (!kbEditorAuthenticated) {
                kbEditorFeedback.textContent = 'Area protetta: sblocca prima di esportare.';
                return;
            }

            const payload = buildConsolidatedDatabasePayload();
            const stamp = new Date().toISOString().replace(/[:.]/g, '-');
            downloadJson(`medieval_characters_seed_editor_${stamp}.json`, payload);
            kbEditorFeedback.textContent = `Export completato (${payload.characters.length} entry).`;
        }

        function openNetworkPopup() {
            if (!currentNetworkData || !currentNetworkOptions || !currentNetworkClickHandler) {
                searchStatus.textContent = 'Seleziona un personaggio o un luogo per generare la rete prima di espanderla.';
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

            searchReviewSummary.innerHTML = `Chiave cache: <strong>${review.cacheKey}</strong><br>${review.results.length} risultati trovati, ${review.newCount} nuovi e ${review.duplicateCount} giÃ  presenti nel database/app.<br>Selezionati ora: <strong>${selectedEntries.length}</strong> (${selectedNew} nuovi, ${selectedDuplicates} duplicati da fondere).`;
        }

        function openSearchReviewModal(review) {
            pendingSearchReview = review;
            searchReviewTitle.textContent = `Query: ${review.originalQuery}`;
            searchReviewList.innerHTML = review.entries.map((entry) => `
                <div class="review-item ${entry.duplicate ? 'duplicate' : 'new-item'}">
                    <input class="review-checkbox" type="checkbox" data-index="${entry.index}" ${entry.selected ? 'checked' : ''}>
                    <div class="review-item-body">
                        <strong>${entry.char.name}</strong>
                        <span class="review-badge ${entry.duplicate ? 'duplicate' : 'new-item'}">${entry.duplicate ? 'Gia presente' : 'Nuovo'}</span><br>
                        <span>${entry.char.birth}-${entry.char.death} | ${getCharacterBirthPlace(entry.char)}</span><br>
                        <span style="color:#64748b;">${entry.char.type}</span>
                        <div class="review-help">${entry.duplicate ? 'Se selezionato, i dati vengono fusi con la voce esistente.' : 'Se selezionato, il personaggio viene aggiunto e salvato nella cache.'}</div>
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
                searchStatus.textContent = 'Nessun risultato selezionato: nessuna chiave cache salvata.';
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
                }
            });

            const { cacheKey } = pendingSearchReview;
            setLocalCache(cacheKey, selectedResults);
            const { newCharacters } = mergeOnlineCharacters(newEntries);
            const cacheSize = getCacheSize();
            closeSearchReviewModal();
            updateVisualization();
            searchStatus.textContent = `âœ“ Chiave cache salvata. ${newCharacters.length} nuovi risultati aggiunti, ${mergedDuplicates} duplicati fusi. Cache: ${cacheSize} KB.`;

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
            const seenByNameBirthDeath = new Set();

            keys.forEach((key) => {
                const raw = localStorage.getItem(key);
                if (!raw) return;

                try {
                    const parsed = JSON.parse(raw);
                    cacheEntries[key] = parsed;

                    let payload = [];
                    if (Array.isArray(parsed)) {
                        payload = parsed;
                    } else if (Array.isArray(parsed?.characters)) {
                        payload = parsed.characters;
                    } else if (Array.isArray(parsed?.data)) {
                        payload = parsed.data;
                    }

                    payload.forEach((char) => {
                        if (!char || typeof char !== 'object') return;
                        const name = String(char.name || '').trim();
                        const birth = Number.parseInt(char.birth, 10);
                        const death = Number.parseInt(char.death, 10);
                        if (!name || Number.isNaN(birth) || Number.isNaN(death)) return;

                        const dedupeKey = `${name.toLowerCase()}|${birth}|${death}`;
                        if (seenByNameBirthDeath.has(dedupeKey)) return;
                        seenByNameBirthDeath.add(dedupeKey);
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
                events: events.length ? events : ['Evento storico medievale'],
                description: description.slice(0, 700),
                source: typeof raw.source === 'string' && raw.source.trim() ? raw.source.trim() : 'cache-import',
                nation: typeof raw.nation === 'string' && raw.nation.trim() ? raw.nation.trim() : 'Sconosciuta'
            };
        }

        function mergeImportedCharactersIntoRemote(importedCharacters) {
            const existingKeys = new Set(
                [...medievalData.characters, ...remoteCharacters]
                    .map(char => `${String(char.name || '').toLowerCase()}|${char.birth}|${char.death}`)
            );

            const inserted = [];
            importedCharacters.forEach((char) => {
                const key = `${char.name.toLowerCase()}|${char.birth}|${char.death}`;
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

        function importManagedCachePayload(payload) {
            const rawChars = collectCharactersFromImportPayload(payload);
            const normalizedChars = rawChars
                .map((char, index) => normalizeImportedCharacter(char, index))
                .filter(Boolean);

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
                const name = String(char.name || '').trim();
                const birth = Number.parseInt(char.birth, 10);
                const death = Number.parseInt(char.death, 10);
                if (!name || Number.isNaN(birth) || Number.isNaN(death)) return;

                const key = `${name.toLowerCase()}|${birth}|${death}`;
                if (existingByKey.has(key)) return;

                const birthPlace = getCharacterBirthPlace(char);
                existingByKey.set(key, {
                    id: 20000 + existingByKey.size,
                    name,
                    birth,
                    death,
                    type: String(char.type || 'Personaggio storico').slice(0, 60),
                    lat: Number.parseFloat(char.lat),
                    lon: Number.parseFloat(char.lon),
                    birth_place: birthPlace.slice(0, 90),
                    places: Array.isArray(char.places) ? dedupeCaseInsensitive(char.places).slice(0, 12) : [birthPlace],
                    cities: getCharacterCities(char),
                    events: Array.isArray(char.events) && char.events.length ? dedupeCaseInsensitive(char.events).slice(0, 8) : ['Evento storico medievale'],
                    description: String(char.description || 'Personaggio storico consolidato da cache.').slice(0, 700),
                    nation: String(char.nation || 'Sconosciuta').slice(0, 70),
                    source: typeof char.source === 'string' && char.source.trim() ? char.source.trim() : 'cache-consolidation'
                });
            });

            const consolidatedCharacters = Array.from(existingByKey.values());
            const exportCityRegistry = new Map();

            medievalData.places.forEach((place) => {
                const key = toCityKey(place.name);
                if (!key || !hasValidCoordinates(place.lat, place.lon)) return;
                exportCityRegistry.set(key, {
                    name: String(place.name || '').trim(),
                    lat: Number.parseFloat(place.lat),
                    lon: Number.parseFloat(place.lon),
                    estimated: false,
                    source: 'seed-place'
                });
            });

            getCityRegistryEntries().forEach((entry) => {
                const key = toCityKey(entry.name);
                if (!key || !hasValidCoordinates(entry.lat, entry.lon)) return;
                if (!exportCityRegistry.has(key)) {
                    exportCityRegistry.set(key, {
                        name: entry.name,
                        lat: Number.parseFloat(entry.lat),
                        lon: Number.parseFloat(entry.lon),
                        estimated: entry.estimated === true,
                        source: typeof entry.source === 'string' ? entry.source : 'unknown'
                    });
                }
            });

            consolidatedCharacters.forEach((char) => {
                const lat = Number.parseFloat(char.lat);
                const lon = Number.parseFloat(char.lon);
                if (!hasValidCoordinates(lat, lon)) return;

                const candidates = dedupeCaseInsensitive([
                    char.birth_place,
                    ...(Array.isArray(char.cities) ? char.cities : [])
                ]);

                candidates.forEach((cityName) => {
                    const key = toCityKey(cityName);
                    if (!key || exportCityRegistry.has(key)) return;
                    exportCityRegistry.set(key, {
                        name: normalizeCityName(cityName),
                        lat,
                        lon,
                        estimated: true,
                        source: 'consolidation-fallback'
                    });
                });
            });

            return {
                meta: {
                    generatedAt: new Date().toISOString(),
                    period: {
                        label: 'Esteso',
                        start: HISTORICAL_BOUNDS.min,
                        end: HISTORICAL_BOUNDS.max
                    },
                    model: 'cache-consolidation',
                    target: existingByKey.size,
                    actual: existingByKey.size,
                    countries: COUNTRY_BATCHES
                },
                city_registry: Array.from(exportCityRegistry.values())
                    .sort((left, right) => left.name.localeCompare(right.name, 'it', { sensitivity: 'base' })),
                characters: consolidatedCharacters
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
                medievalData.characters.map(c => `${c.name.toLowerCase()}|${c.birth}|${c.death}`)
            );

            let inserted = 0;
            seedCharacters.forEach(char => {
                const key = `${char.name.toLowerCase()}|${char.birth}|${char.death}`;
                if (!existingKeySet.has(key)) {
                    medievalData.characters.push(char);
                    existingKeySet.add(key);
                    inserted++;
                }
            });

            return inserted;
        }

        async function loadSeedCharacters() {
            // 1) Prova cache browser
            const cached = localStorage.getItem(SEED_LOCAL_CACHE_KEY);
            if (cached) {
                try {
                    const parsed = JSON.parse(cached);
                    const payload = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.characters) ? parsed.characters : []);
                    const cachedCityRegistry = Array.isArray(parsed?.city_registry) ? parsed.city_registry : [];
                    const normalized = payload
                        .map((raw, idx) => normalizeSeedCharacter(raw, idx))
                        .filter(Boolean);

                    const count = mergeSeedCharacters(normalized);
                    initializeCityRegistry(cachedCityRegistry);
                    return { loaded: count, source: 'cache-browser' };
                } catch (error) {
                    console.warn('Cache dataset locale non valida, provo file su disco.', error);
                }
            }

            // 2) Prova file locale seed (prima in data/, poi fallback in root)
            for (let i = 0; i < SEED_DATA_PATHS.length; i += 1) {
                const seedPath = SEED_DATA_PATHS[i];
                try {
                    const response = await fetch(seedPath, { cache: 'no-store' });
                    if (!response.ok) continue;

                    const parsed = await response.json();
                    const payload = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.characters) ? parsed.characters : []);
                    const fileCityRegistry = Array.isArray(parsed?.city_registry) ? parsed.city_registry : [];
                    const normalized = payload
                        .map((raw, idx) => normalizeSeedCharacter(raw, idx))
                        .filter(Boolean);

                    const count = mergeSeedCharacters(normalized);
                    initializeCityRegistry(fileCityRegistry);

                    if (normalized.length > 0) {
                        localStorage.setItem(SEED_LOCAL_CACHE_KEY, JSON.stringify({
                            characters: normalized,
                            city_registry: getCityRegistryEntries()
                        }));
                    }

                    return { loaded: count, source: seedPath };
                } catch (error) {
                    console.warn(`Impossibile caricare dataset seed da ${seedPath}.`, error);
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
                ? 'Modalita tutto periodo attiva: mostrati i personaggi dal 500 al 2026 senza filtro annuale.'
                : `Epoca selezionata: ${getCurrentEpoch().label} (${yearSlider.min}-${yearSlider.max}).`;
            updateVisualization();
        });

        radiusSlider.addEventListener('input', (e) => {
            currentRadius = parseInt(e.target.value);
            radiusDisplay.textContent = `${currentRadius} km`;
            updateVisualization();
        });

        clearSelectionBtn.addEventListener('click', () => {
            selectedCharacter = null;
            selectedCenter = null;
            searchStatus.textContent = 'Filtro click azzerato. Ora vedi tutti i personaggi del periodo selezionato.';
            updateVisualization();
            document.getElementById('networkInfo').innerHTML = 'Clicca su un personaggio per vedere le connessioni con altri personaggi attraverso citta ed eventi comuni.';
        });

        deleteCacheKeyBtn.addEventListener('click', () => {
            const rawKeys = cacheKeyInput.value
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean);

            if (rawKeys.length === 0) {
                const available = getManagedCacheKeys();
                searchStatus.textContent = `Inserisci almeno una chiave cache. Chiavi disponibili: ${available.slice(0, 6).join(', ') || 'nessuna'}`;
                return;
            }

            let removed = 0;
            rawKeys.forEach((key) => {
                if (removeManagedCacheByKey(key)) removed++;
            });

            const cacheSize = getCacheSize();
            searchStatus.textContent = `Cache aggiornata: ${removed}/${rawKeys.length} chiavi rimosse. Dimensione cache: ${cacheSize} KB.`;
        });

        clearCacheBtn.addEventListener('click', () => {
            const removed = clearManagedCache();
            const cacheSize = getCacheSize();
            searchStatus.textContent = `Cache svuotata: ${removed} chiavi rimosse. Dimensione cache: ${cacheSize} KB.`;
        });

        exportCacheBtn.addEventListener('click', () => {
            const exported = exportManagedCache();
            searchStatus.textContent = `Export completato: ${exported.meta.cacheEntryCount} chiavi e ${exported.meta.aggregatedCharactersCount} personaggi aggregati.`;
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
                searchStatus.textContent = `Import completato: ${result.restoredCacheEntries} chiavi cache ripristinate, ${result.insertedCharacters} nuovi personaggi inseriti (${result.scannedCharacters} validati).`;
            } catch (error) {
                console.error('Import cache error:', error);
                searchStatus.textContent = `âŒ Import fallito: ${error.message}`;
            }
        });

        consolidateDbBtn.addEventListener('click', () => {
            try {
                const payload = buildConsolidatedDatabasePayload();
                const stamp = new Date().toISOString().replace(/[:.]/g, '-');
                downloadJson(`medieval_characters_seed_consolidated_${stamp}.json`, payload);
                searchStatus.textContent = `Consolidamento pronto: ${payload.characters.length} personaggi esportati in JSON database.`;
            } catch (error) {
                console.error('Consolidation error:', error);
                searchStatus.textContent = `Consolidamento fallito: ${error.message}`;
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
                label: 'Punto selezionato'
            };
            searchStatus.textContent = `Filtro attivo dal click mappa: ${e.latlng.lat.toFixed(3)}, ${e.latlng.lng.toFixed(3)} entro ${currentRadius} km.`;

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
                searchStatus.textContent = `Attenzione: ${filteredChars.length} personaggi visibili. Per migliorare prestazioni, restringi epoca o usa un filtro geografico.`;
            }

            if (isSelectedPlaceContext()) {
                const placeMatches = filterByPlaceMention(selectedCenter.label, filteredChars);

                if (placeMatches.length === 1) {
                    const pivot = placeMatches[0];
                    createNetworkGraph(pivot);
                    document.getElementById('networkInfo').innerHTML = `
                        <strong>${selectedCenter.label}</strong>: 1 personaggio collegato nel periodo ${currentYear} d.C.<br>
                        ðŸŽ¯ Mostrata automaticamente la rete completa di <strong>${pivot.name}</strong>.<br>
                        <small>Puoi cliccare altri nodi per continuare l'esplorazione.</small>
                    `;
                } else {
                    createPlaceNetworkGraph(selectedCenter.label, filteredChars);
                    document.getElementById('networkInfo').innerHTML = `
                        <strong>${selectedCenter.label}</strong>: rete dei personaggi visibili nel periodo ${currentYear} d.C.<br>
                        ðŸ“ Nodi luogo ed evento inclusi, con archi "contemporaneo" quando i periodi si sovrappongono.<br>
                        <small>Clicca un nodo personaggio per passare all'esplorazione centrata su quel personaggio.</small>
                    `;
                }
            }
            
            // NOTA PER ESPANSIONE: Aggiungere clustering dei marker per grandi dataset
            // Usare Leaflet.markercluster plugin
        }

        function updateCharacterList(characters) {
            const listDiv = document.getElementById('characterList');
            
            if (characters.length === 0) {
                listDiv.innerHTML = '<div class="loading">Nessun personaggio trovato in questo periodo/area</div>';
                return;
            }
            
            listDiv.innerHTML = characters.map(char => `
                <div class="character-card ${selectedCharacter && selectedCharacter.id === char.id ? 'active' : ''}" onclick="selectCharacterById(${char.id})">
                    <h3>${char.name}</h3>
                    <p><strong>${char.birth}-${char.death}</strong> | ${char.type}</p>
                    <p>ðŸ“ ${getCharacterBirthPlace(char)}</p>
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
            const char = getAllCharacters().find(c => c.id === id);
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
            
            document.getElementById('networkInfo').innerHTML = `
                <strong>${char.name}</strong> Ã¨ connesso ad altri personaggi attraverso:<br>
                ðŸ™ï¸ <strong>CittÃ  comuni:</strong> ${getCharacterCities(char).join(', ')}<br>
                ðŸ“… <strong>Eventi:</strong> ${char.events.join(', ')}<br>
                <small>Clicca sui nodi del grafo per esplorare le connessioni</small>
            `;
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
            centerChar.events.forEach((event, index) => {
                nodes.push({
                    id: `event:${index}`,
                    label: event,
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
                    label: 'visitÃ²',
                    color: { color: '#2a5298' }
                });
            });

            // Archi da personaggio centrale a eventi
            centerChar.events.forEach((event, index) => {
                edges.push({
                    from: centerChar.id,
                    to: `event:${index}`,
                    label: 'partecipÃ²',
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
                        label: 'contemporaneo a ' + context.sharedCities[0],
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

                char.events.forEach(event => {
                    if (centerChar.events.includes(event)) {
                        const eventIndex = centerChar.events.indexOf(event);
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
                        if (node) showEventParticipants(node.label);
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

            const eventSet = new Set();
            placeCharacters.forEach(char => char.events.forEach(event => eventSet.add(event)));
            const eventList = Array.from(eventSet);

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
                    label: event,
                    group: 'event',
                    shape: 'box'
                });
            });

            const edges = [];

            placeCharacters.forEach(char => {
                edges.push({
                    from: char.id,
                    to: `place:center:${placeName}`,
                    label: 'presente a',
                    color: { color: '#2a5298' }
                });

                char.events.forEach(event => {
                    const eventIndex = eventList.indexOf(event);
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
                            label: 'contemporaneo a ' + context.sharedCities[0],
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
                        if (node) showEventParticipants(node.label);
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

        function showEventParticipants(eventName) {
            const allChars = getAllCharacters();
            const participants = allChars.filter(c => c.events.includes(eventName));
            const infoDiv = document.getElementById('networkInfo');

            if (participants.length === 0) {
                infoDiv.innerHTML = `<strong style="color:#7d3c98;">ðŸŽ­ Evento: ${eventName}</strong><br>Nessun personaggio trovato con questo evento.`;
                return;
            }

            const cards = participants.map(c => `
                <div onclick="selectCharacterById(${c.id})" style="display:flex;align-items:baseline;gap:0.5rem;padding:0.35rem 0.4rem;border-bottom:1px solid #e2e8f0;cursor:pointer;border-radius:4px;transition:background 0.15s;" onmouseover="this.style.background='#f1f5f9'" onmouseout="this.style.background=''">
                    <span style="font-weight:600;color:#1e3c72;min-width:0;flex:1;">${c.name}</span>
                    <span style="font-size:0.78rem;color:#64748b;white-space:nowrap;">${c.birth}â€“${c.death}</span>
                    <span style="font-size:0.78rem;color:#475569;white-space:nowrap;">ðŸ“ ${getCharacterBirthPlace(c)}</span>
                </div>
            `).join('');

            infoDiv.innerHTML = `
                <strong style="color:#7d3c98;">ðŸŽ­ Evento: ${eventName}</strong><br>
                <span style="font-size:0.82rem;color:#475569;">${participants.length} partecipant${participants.length === 1 ? 'e' : 'i'} â€” clicca un nome per esplorare:</span>
                <div style="margin-top:0.5rem;max-height:160px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:6px;padding:0.2rem;">
                    ${cards}
                </div>
            `;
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
                searchStatus.textContent = `Wikidata occupato (429). Nuovo tentativo tra ${Math.ceil(waitMs / 1000)}s...`;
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

            let targetCharacter = null;
            if (newCharacters.length > 0) {
                targetCharacter = newCharacters[0];
            } else {
                targetCharacter = remoteCharacters.find(c => c.wikidataId === uniqueMapped[0].wikidataId) || null;
            }

            if (targetCharacter) {
                selectedCharacter = targetCharacter;
                setCurrentYear(targetCharacter.birth, { syncEpoch: true });
                selectedCenter = {
                    lat: targetCharacter.lat,
                    lon: targetCharacter.lon,
                    label: targetCharacter.name
                };
                map.setView([targetCharacter.lat, targetCharacter.lon], 5);
            }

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
            const cities = rawCities.filter(c => typeof c === 'string').slice(0, 20);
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
                events: events.length ? events : ['Ricerca DeepSeek'],
                description: description.substring(0, 500),
                source: 'deepseek_llm'
            };
        }

        async function searchOnlineWithSparql(term) {
            const cleaned = term.trim();
            if (!cleaned) {
                searchStatus.textContent = 'Inserisci un nome per la ricerca.';
                return;
            }

            if (!deepseekApiKey) {
                searchStatus.textContent = 'âŒ API Key DeepSeek non configurata. Clicca su âš™ï¸ API Key.';
                return;
            }

            if (isSearchRunning) {
                searchStatus.textContent = 'Ricerca gia in corso. Attendi il completamento.';
                return;
            }

            // Controlla cache locale (localStorage)
            const cacheKey = cleaned.toLowerCase();
            const cachedLocally = getLocalCache(cacheKey);
            if (cachedLocally) {
                const { newCharacters } = mergeOnlineCharacters(cachedLocally);
                const cacheSize = getCacheSize();
                searchStatus.textContent = `ðŸ“¦ Da cache locale: ${newCharacters.length} risultati (Cache: ${cacheSize} KB).`;
                return;
            }

            isSearchRunning = true;
            searchBtn.disabled = true;
            searchStatus.textContent = `ðŸ” Ricerca in corso per "${cleaned}" con DeepSeek...`;

            try {
                                const requestedLimit = parseRequestedResultLimit(cleaned);
                const systemPrompt = `Sei un esperto di storia. Quando richiesto, fornisci dati su personaggi storici (500-2026 d.C.) in formato JSON valido.`;
                
                                const userPrompt = `Interpreta questa query di ricerca storica: "${cleaned}".

                Restituisci al massimo ${requestedLimit} personaggi storici reali che soddisfano i criteri della query. Se la query sembra riferirsi a una sola persona, restituisci un solo risultato; se la query richiede un insieme di persone (per luogo, intervallo cronologico, ruolo, evento), restituisci i migliori risultati coerenti.

Fornisci i dati in questo formato JSON esatto (array):
[{
  "name": "Nome Completo",
  "birth": 1194,
  "death": 1250,
  "type": "Titolo o occupazione",
  "lat": 40.7128,
  "lon": 14.3394,
  "birth_place": "CittÃ  di nascita",
  "places": ["Luogo1", "Luogo2", "Luogo3"],
  "cities": ["CittÃ 1", "CittÃ 2", "CittÃ 3"],
  "events": ["Evento1", "Evento2"],
  "description": "Breve biografia"
}]

Requisiti:
- Usa coordinate geografiche valide (lat: -90 a 90, lon: -180 a 180)
- Anni tra 500 e 2026
- Il campo cities deve contenere le citta principali di attivita del personaggio
- Rispetta i filtri presenti nella query: luogo, intervallo anni, numero massimo, ruolo, area geografica
- Non restituire piÃ¹ di ${requestedLimit} risultati
- Se non conosci il personaggio, restituisci []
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
                        max_tokens: 2000,
                        response_format: { type: 'text' }
                    })
                });

                if (response.status === 401) {
                    searchStatus.textContent = 'âŒ API Key DeepSeek non valida. Controlla le credenziali.';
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
                    searchStatus.textContent = 'âš ï¸ Risposta vuota da DeepSeek.';
                    return;
                }

                // Estrae JSON dalla risposta
                const jsonMatch = content.match(/\[[\s\S]*\]/);
                if (!jsonMatch) {
                    searchStatus.textContent = 'âš ï¸ DeepSeek non ha fornito dati validi. Prova un altro nome.';
                    return;
                }

                const parsed = JSON.parse(jsonMatch[0]);
                if (!Array.isArray(parsed)) {
                    searchStatus.textContent = 'âš ï¸ Formato risposta non valido.';
                    return;
                }

                // Valida e filtra i dati
                const validated = parsed
                    .map(validateCharacterData)
                    .filter(Boolean);

                if (validated.length === 0) {
                    searchStatus.textContent = 'âŒ Nessun personaggio valido trovato. Prova un altro nome.';
                    return;
                }

                const review = buildSearchReview(validated, cacheKey, cleaned);
                openSearchReviewModal(review);
                searchStatus.textContent = `Anteprima pronta: ${review.results.length} risultati trovati. Conferma per salvarli in cache.`;

            } catch (error) {
                console.error('DeepSeek search error:', error);
                searchStatus.textContent = `âŒ Errore ricerca: ${error.message}`;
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
                addFeedback.textContent = 'Compila nome, tipo e luogo di nascita.';
                return;
            }

            if (Number.isNaN(birth) || Number.isNaN(death) || birth > death) {
                addFeedback.textContent = 'Controlla gli anni: nascita e morte devono essere numeri validi.';
                return;
            }

            if (Number.isNaN(lat) || Number.isNaN(lon)) {
                addFeedback.textContent = 'Coordinate non valide. Inserisci latitudine e longitudine corrette.';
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
            addFeedback.textContent = `Personaggio aggiunto: ${name}.`;
            searchStatus.textContent = `Nuovo personaggio inserito manualmente: ${name}.`;
        });

        function buildStructuredSearchQuery() {
            const count = Number.parseInt(structuredCountInput.value, 10);
            const startYear = Number.parseInt(structuredStartYearInput.value, 10);
            const endYear = Number.parseInt(structuredEndYearInput.value, 10);
            const place = structuredPlaceInput.value.trim();

            if (Number.isNaN(count) || count < 1) {
                searchStatus.textContent = 'Inserisci un numero personaggi valido (>= 1).';
                return null;
            }

            if (!Number.isNaN(startYear) && !Number.isNaN(endYear) && startYear > endYear) {
                searchStatus.textContent = 'Periodo non valido: l\'anno iniziale non puo superare l\'anno finale.';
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
            searchStatus.textContent = 'Aggiunta alla cache annullata dall\'utente.';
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
                kbEditorFeedback.textContent = 'Password non valida.';
                return;
            }

            setKbEditorAuthState(true);
            kbEditorPasswordInput.value = '';
            kbEditorFeedback.textContent = 'Accesso autorizzato.';
        });

        kbEditorLockBtn.addEventListener('click', () => {
            setKbEditorAuthState(false);
            kbEditorFeedback.textContent = 'Editor bloccato.';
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
            const itemId = Number.parseInt(button.dataset.id, 10);
            if (Number.isNaN(itemId)) return;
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
                if (!Array.isArray(payload)) return;

                payload.forEach(char => {
                    if (!char || typeof char !== 'object') return;
                    const name = String(char.name || '').trim();
                    const birth = Number.parseInt(char.birth, 10);
                    const death = Number.parseInt(char.death, 10);
                    const lat = Number.parseFloat(char.lat);
                    const lon = Number.parseFloat(char.lon);

                    if (!name || Number.isNaN(birth) || Number.isNaN(death) || Number.isNaN(lat) || Number.isNaN(lon)) return;
                    if (birth > death || Math.abs(lat) > 90 || Math.abs(lon) > 180) return;

                    const dedupKey = `${name.toLowerCase()}|${birth}|${death}`;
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

            return totalInserted;
        }

        async function initializeApp() {
            // Inizializza API key dal localStorage
            initializeApiKey();
            updateApiStatus(!!deepseekApiKey);
            setKbEditorAuthState(localStorage.getItem(KB_EDITOR_AUTH_STORAGE_KEY) === '1');
            configureYearSliderForEpoch();
            initializeCityRegistry();

            const seedLoad = await loadSeedCharacters();
            if (seedLoad.loaded > 0) {
                searchStatus.textContent = `Dataset locale caricato: ${seedLoad.loaded} personaggi (${seedLoad.source}).`;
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
                if (window.map) window.map.invalidateSize();
            }

            function onMouseUp() {
                handle.classList.remove('dragging');
                document.body.style.userSelect = '';
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup',   onMouseUp);
                if (window.map) window.map.invalidateSize();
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
