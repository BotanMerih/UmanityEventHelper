// ========================================================
// UMA MUSUME TOURNAMENT — INDEXEDDB DATABASE ENGINE
// ========================================================

const DB_NAME = 'UmaTournamentDB';
const DB_VERSION = 2;

let dbInstance = null;

export function openDatabase() {
    if (dbInstance) return Promise.resolve(dbInstance);

    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;

            // 1. Tournaments Store
            if (!db.objectStoreNames.contains('tournaments')) {
                db.createObjectStore('tournaments', { keyPath: 'id' });
            }

            // 2. Teams Store
            if (!db.objectStoreNames.contains('teams')) {
                const teamsStore = db.createObjectStore('teams', { keyPath: 'id' });
                teamsStore.createIndex('tournamentId', 'tournamentId', { unique: false });
                teamsStore.createIndex('teamNumber', 'teamNumber', { unique: false });
            }

            // 3. Umas Store (Catalog)
            if (!db.objectStoreNames.contains('umas')) {
                const umasStore = db.createObjectStore('umas', { keyPath: 'id' });
                umasStore.createIndex('slug', 'slug', { unique: true });
                umasStore.createIndex('type', 'type', { unique: false });
                umasStore.createIndex('active', 'active', { unique: false });
            }

            // 4. Team Slots Store (4 Limited + 2 Free per team)
            if (!db.objectStoreNames.contains('teamSlots')) {
                const slotsStore = db.createObjectStore('teamSlots', { keyPath: 'id' });
                slotsStore.createIndex('teamId', 'teamId', { unique: false });
                slotsStore.createIndex('umaId', 'umaId', { unique: false });
                slotsStore.createIndex('slotType', 'slotType', { unique: false });
            }

            // 5. Reroll Audit Events Log
            if (!db.objectStoreNames.contains('rerollEvents')) {
                const rerollStore = db.createObjectStore('rerollEvents', { keyPath: 'id' });
                rerollStore.createIndex('tournamentId', 'tournamentId', { unique: false });
                rerollStore.createIndex('timestamp', 'timestamp', { unique: false });
            }

            // 6. Tournament Activity Events Timeline Log
            if (!db.objectStoreNames.contains('tournamentEvents')) {
                const eventsStore = db.createObjectStore('tournamentEvents', { keyPath: 'id' });
                eventsStore.createIndex('tournamentId', 'tournamentId', { unique: false });
                eventsStore.createIndex('timestamp', 'timestamp', { unique: false });
            }

            // 7. Settings Store
            if (!db.objectStoreNames.contains('settings')) {
                db.createObjectStore('settings', { keyPath: 'key' });
            }

            // 8. Players Store (Player/Trainer Catalog & Assignments)
            if (!db.objectStoreNames.contains('players')) {
                const playersStore = db.createObjectStore('players', { keyPath: 'id' });
                playersStore.createIndex('assignedTeamId', 'assignedTeamId', { unique: false });
            }
        };

        request.onsuccess = (event) => {
            dbInstance = event.target.result;
            resolve(dbInstance);
        };

        request.onerror = (event) => {
            console.error("IndexedDB Open Error:", event.target.error);
            reject(event.target.error);
        };
    });
}

// Low-level helper: Get all items from a store
export async function getAllFromStore(storeName) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error);
    });
}

// Low-level helper: Get single item by key
export async function getFromStore(storeName, key) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const request = store.get(key);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
    });
}

// Low-level helper: Put single item
export async function putToStore(storeName, item) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.put(item);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Low-level helper: Bulk put items in single transaction
export async function bulkPutToStore(storeName, items) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        items.forEach(item => store.put(item));
        transaction.oncomplete = () => resolve(true);
        transaction.onerror = () => reject(transaction.error);
    });
}

// Low-level helper: Clear store
export async function clearStore(storeName) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.clear();
        request.onsuccess = () => resolve(true);
        request.onerror = () => reject(request.error);
    });
}
