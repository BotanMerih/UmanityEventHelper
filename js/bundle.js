// ========================================================
// UMA MUSUME TOURNAMENT — STANDALONE BUNDLE (NO-CORS / FILE:// COMPATIBLE)
// ========================================================

(function () {
    'use strict';

    // --------------------------------------------------------
    // 1. CONFIG & CONSTANTS
    // --------------------------------------------------------
    const APP_NAME = "Uma Musume Grand Prix 2026";
    const DEFAULT_TOURNAMENT_ID = "00000000-0000-0000-0000-000000000001";
    const DB_NAME = 'UmaTournamentDB';
    const DB_VERSION = 2;

    // --------------------------------------------------------
    // 2. UMA CATALOG DATA & SVG AVATAR GENERATOR
    // --------------------------------------------------------
    const FREE_UMAS = [
        { id: 'u-free-001', name: 'Agnes Tachyon - OG', slug: 'agnes-tachyon-og', type: 'FREE', color: '#38b000' },
        { id: 'u-free-002', name: 'Air Groove - OG', slug: 'air-groove-og', type: 'FREE', color: '#9b5de5' },
        { id: 'u-free-003', name: 'Daiwa Scarlet - OG', slug: 'daiwa-scarlet-og', type: 'FREE', color: '#ff006e' },
        { id: 'u-free-004', name: 'El Condor Pasa - OG', slug: 'el-condor-pasa-og', type: 'FREE', color: '#f4a261' },
        { id: 'u-free-005', name: 'Gold Ship - OG', slug: 'gold-ship-og', type: 'FREE', color: '#ff007f' },
        { id: 'u-free-006', name: 'Grass Wonder - OG', slug: 'grass-wonder-og', type: 'FREE', color: '#e76f51' },
        { id: 'u-free-007', name: 'Haru Urara - OG', slug: 'haru-urara-og', type: 'FREE', color: '#ff99c8' },
        { id: 'u-free-008', name: 'King Halo - OG', slug: 'king-halo-og', type: 'FREE', color: '#00b4d8' },
        { id: 'u-free-009', name: 'Matikanefukukitaru - OG', slug: 'matikanefukukitaru-og', type: 'FREE', color: '#f4a261' },
        { id: 'u-free-010', name: 'Matikanetannhauser - OG', slug: 'matikanetannhauser-og', type: 'FREE', color: '#e76f51' },
        { id: 'u-free-011', name: 'Mayano Top Gun - OG', slug: 'mayano-top-gun-og', type: 'FREE', color: '#f15bb5' },
        { id: 'u-free-012', name: 'Mejiro Ryan - OG', slug: 'mejiro-ryan-og', type: 'FREE', color: '#00bbf9' },
        { id: 'u-free-013', name: 'Nice Nature - OG', slug: 'nice-nature-og', type: 'FREE', color: '#e63946' },
        { id: 'u-free-014', name: 'Sakura Bakushin O - OG', slug: 'sakura-bakushin-o-og', type: 'FREE', color: '#ff007f' },
        { id: 'u-free-015', name: 'Super Creek - OG', slug: 'super-creek-og', type: 'FREE', color: '#00f5d4' },
        { id: 'u-free-016', name: 'Vodka - OG', slug: 'vodka-og', type: 'FREE', color: '#ffbe0b' },
        { id: 'u-free-017', name: 'Winning Ticket - OG', slug: 'winning-ticket-og', type: 'FREE', color: '#f77f00' }
    ];

    const LIMITED_UMAS = [
        { id: 'u-lim-001', name: 'Admire Vega - OG', slug: 'admire-vega-og', type: 'LIMITED', color: '#7209b7' },
        { id: 'u-lim-002', name: 'Agnes Digital - OG', slug: 'agnes-digital-og', type: 'LIMITED', color: '#ff007f' },
        { id: 'u-lim-003', name: 'Air Groove - Wedding', slug: 'air-groove-wedding', type: 'LIMITED', color: '#e0aaff' },
        { id: 'u-lim-004', name: 'Air Shakur - OG', slug: 'air-shakur-og', type: 'LIMITED', color: '#3a86ff' },
        { id: 'u-lim-005', name: 'Bamboo Memory - OG', slug: 'bamboo-memory-og', type: 'LIMITED', color: '#2a9d8f' },
        { id: 'u-lim-006', name: 'Biwa Hayahide - OG', slug: 'biwa-hayahide-og', type: 'LIMITED', color: '#e8e8e8' },
        { id: 'u-lim-007', name: 'Biwa Hayahide - Christmas', slug: 'biwa-hayahide-christmas', type: 'LIMITED', color: '#e63946' },
        { id: 'u-lim-008', name: 'Copano Rickey - OG', slug: 'copano-rickey-og', type: 'LIMITED', color: '#f4a261' },
        { id: 'u-lim-009', name: 'Curren Chan - OG', slug: 'curren-chan-og', type: 'LIMITED', color: '#ffb5a7' },
        { id: 'u-lim-010', name: 'Curren Chan - Wedding', slug: 'curren-chan-wedding', type: 'LIMITED', color: '#fcd5ce' },
        { id: 'u-lim-011', name: 'Eishin Flash - OG', slug: 'eishin-flash-og', type: 'LIMITED', color: '#457b9d' },
        { id: 'u-lim-012', name: 'Eishin Flash - Valentine', slug: 'eishin-flash-valentine', type: 'LIMITED', color: '#ff70a6' },
        { id: 'u-lim-013', name: 'El Condor Pasa - Fantasy', slug: 'el-condor-pasa-fantasy', type: 'LIMITED', color: '#ffb703' },
        { id: 'u-lim-014', name: 'Fine Motion - OG', slug: 'fine-motion-og', type: 'LIMITED', color: '#ffc6ff' },
        { id: 'u-lim-015', name: 'Fine Motion - Wedding', slug: 'fine-motion-wedding', type: 'LIMITED', color: '#f72585' },
        { id: 'u-lim-016', name: 'Fuji Kiseki - OG', slug: 'fuji-kiseki-og', type: 'LIMITED', color: '#540b0e' },
        { id: 'u-lim-017', name: 'Fuji Kiseki - Ballroom', slug: 'fuji-kiseki-ballroom', type: 'LIMITED', color: '#9b5de5' },
        { id: 'u-lim-018', name: 'Gold City - OG', slug: 'gold-city-og', type: 'LIMITED', color: '#fb8500' },
        { id: 'u-lim-019', name: 'Gold City - Festival', slug: 'gold-city-festival', type: 'LIMITED', color: '#ff007f' },
        { id: 'u-lim-020', name: 'Gold Ship - Summer', slug: 'gold-ship-summer', type: 'LIMITED', color: '#00f0ff' },
        { id: 'u-lim-021', name: 'Grass Wonder - Fantasy', slug: 'grass-wonder-fantasy', type: 'LIMITED', color: '#70e000' },
        { id: 'u-lim-022', name: 'Haru Urara - New Year', slug: 'haru-urara-new-year', type: 'LIMITED', color: '#ff007f' },
        { id: 'u-lim-023', name: 'Hishi Akebono - OG', slug: 'hishi-akebono-og', type: 'LIMITED', color: '#ffbe0b' },
        { id: 'u-lim-024', name: 'Hishi Amazon - OG', slug: 'hishi-amazon-og', type: 'LIMITED', color: '#9e2a2b' },
        { id: 'u-lim-025', name: 'Inari One - OG', slug: 'inari-one-og', type: 'LIMITED', color: '#fb8500' },
        { id: 'u-lim-026', name: 'Ines Fujin - OG', slug: 'ines-fujin-og', type: 'LIMITED', color: '#00b4d8' },
        { id: 'u-lim-027', name: 'Kawakami Princess - OG', slug: 'kawakami-princess-og', type: 'LIMITED', color: '#ffafcc' },
        { id: 'u-lim-028', name: 'King Halo - Cheerleader', slug: 'king-halo-cheerleader', type: 'LIMITED', color: '#ffbe0b' },
        { id: 'u-lim-029', name: 'Kitasan Black - OG', slug: 'kitasan-black-og', type: 'LIMITED', color: '#111111' },
        { id: 'u-lim-030', name: 'Manhattan Cafe - OG', slug: 'manhattan-cafe-og', type: 'LIMITED', color: '#2b2d42' },
        { id: 'u-lim-031', name: 'Maruzensky - OG', slug: 'maruzensky-og', type: 'LIMITED', color: '#e63946' },
        { id: 'u-lim-032', name: 'Maruzensky - Summer', slug: 'maruzensky-summer', type: 'LIMITED', color: '#00f0ff' },
        { id: 'u-lim-033', name: 'Matikanefukukitaru - Full Armor', slug: 'matikanefukukitaru-full-armor', type: 'LIMITED', color: '#3a86ff' },
        { id: 'u-lim-034', name: 'Mayano Top Gun - Wedding', slug: 'mayano-top-gun-wedding', type: 'LIMITED', color: '#ffc6ff' },
        { id: 'u-lim-035', name: 'Mejiro Ardan - OG', slug: 'mejiro-ardan-og', type: 'LIMITED', color: '#b8c0ff' },
        { id: 'u-lim-036', name: 'Mejiro Bright - OG', slug: 'mejiro-bright-og', type: 'LIMITED', color: '#90e0ef' },
        { id: 'u-lim-037', name: 'Mejiro Dober - OG', slug: 'mejiro-dober-og', type: 'LIMITED', color: '#48cae4' },
        { id: 'u-lim-038', name: 'Mejiro Dober - Camping', slug: 'mejiro-dober-camping', type: 'LIMITED', color: '#2a9d8f' },
        { id: 'u-lim-039', name: 'Mejiro McQueen - OG', slug: 'mejiro-mcqueen-og', type: 'LIMITED', color: '#90e0ef' },
        { id: 'u-lim-040', name: 'Mejiro McQueen - Anime Collab', slug: 'mejiro-mcqueen-anime-collab', type: 'LIMITED', color: '#d4af37' },
        { id: 'u-lim-041', name: 'Mejiro McQueen - Summer', slug: 'mejiro-mcqueen-summer', type: 'LIMITED', color: '#00f0ff' },
        { id: 'u-lim-042', name: 'Mejiro Palmer - OG', slug: 'mejiro-palmer-og', type: 'LIMITED', color: '#70e000' },
        { id: 'u-lim-043', name: 'Meisho Doto - OG', slug: 'meisho-doto-og', type: 'LIMITED', color: '#b5e2fa' },
        { id: 'u-lim-044', name: 'Mihono Bourbon - OG', slug: 'mihono-bourbon-og', type: 'LIMITED', color: '#3a86ff' },
        { id: 'u-lim-045', name: 'Mihono Bourbon - Valentine', slug: 'mihono-bourbon-valentine', type: 'LIMITED', color: '#ff70a6' },
        { id: 'u-lim-046', name: 'Narita Brian - OG', slug: 'narita-brian-og', type: 'LIMITED', color: '#333333' },
        { id: 'u-lim-047', name: 'Narita Taishin - OG', slug: 'narita-taishin-og', type: 'LIMITED', color: '#8338ec' },
        { id: 'u-lim-048', name: 'Narita Taishin - Steampunk', slug: 'narita-taishin-steampunk', type: 'LIMITED', color: '#d4af37' },
        { id: 'u-lim-049', name: 'Nice Nature - Cheerleader', slug: 'nice-nature-cheerleader', type: 'LIMITED', color: '#ffbe0b' },
        { id: 'u-lim-050', name: 'Nishino Flower - OG', slug: 'nishino-flower-og', type: 'LIMITED', color: '#ffb5a7' },
        { id: 'u-lim-051', name: 'Oguri Cap - OG', slug: 'oguri-cap-og', type: 'LIMITED', color: '#8338ec' },
        { id: 'u-lim-052', name: 'Oguri Cap - Christmas', slug: 'oguri-cap-christmas', type: 'LIMITED', color: '#e63946' },
        { id: 'u-lim-053', name: 'Rice Shower - OG', slug: 'rice-shower-og', type: 'LIMITED', color: '#48cae4' },
        { id: 'u-lim-054', name: 'Rice Shower - Halloween', slug: 'rice-shower-halloween', type: 'LIMITED', color: '#ff70a6' },
        { id: 'u-lim-055', name: 'Sakura Chiyono O - OG', slug: 'sakura-chiyono-o-og', type: 'LIMITED', color: '#ffb5a7' },
        { id: 'u-lim-056', name: 'Satono Diamond - OG', slug: 'satono-diamond-og', type: 'LIMITED', color: '#2a9d8f' },
        { id: 'u-lim-057', name: 'Seiun Sky - OG', slug: 'seiun-sky-og', type: 'LIMITED', color: '#90e0ef' },
        { id: 'u-lim-058', name: 'Seiun Sky - Ballroom', slug: 'seiun-sky-ballroom', type: 'LIMITED', color: '#9b5de5' },
        { id: 'u-lim-059', name: 'Silence Suzuka - OG', slug: 'silence-suzuka-og', type: 'LIMITED', color: '#70e000' },
        { id: 'u-lim-060', name: 'Smart Falcon - OG', slug: 'smart-falcon-og', type: 'LIMITED', color: '#ff99c8' },
        { id: 'u-lim-061', name: 'Smart Falcon - Grand Concert', slug: 'smart-falcon-grand-concert', type: 'LIMITED', color: '#ff007f' },
        { id: 'u-lim-062', name: 'Seeking The Pearl - OG', slug: 'seeking-the-pearl-og', type: 'LIMITED', color: '#ffbe0b' },
        { id: 'u-lim-063', name: 'Special Week - OG', slug: 'special-week-og', type: 'LIMITED', color: '#ff70a6' },
        { id: 'u-lim-064', name: 'Special Week - Summer', slug: 'special-week-summer', type: 'LIMITED', color: '#00f0ff' },
        { id: 'u-lim-065', name: 'Special Week - Commander', slug: 'special-week-commander', type: 'LIMITED', color: '#3a86ff' },
        { id: 'u-lim-066', name: 'Super Creek - Halloween', slug: 'super-creek-halloween', type: 'LIMITED', color: '#ff70a6' },
        { id: 'u-lim-067', name: 'Sweep Tosho - OG', slug: 'sweep-tosho-og', type: 'LIMITED', color: '#9b5de5' },
        { id: 'u-lim-068', name: 'Symboli Rudolf - OG', slug: 'symboli-rudolf-og', type: 'LIMITED', color: '#d4af37' },
        { id: 'u-lim-069', name: 'Symboli Rudolf - Festival', slug: 'symboli-rudolf-festival', type: 'LIMITED', color: '#ff007f' },
        { id: 'u-lim-070', name: 'Taiki Shuttle - OG', slug: 'taiki-shuttle-og', type: 'LIMITED', color: '#fb8500' },
        { id: 'u-lim-071', name: 'Taiki Shuttle - Camping', slug: 'taiki-shuttle-camping', type: 'LIMITED', color: '#2a9d8f' },
        { id: 'u-lim-072', name: 'Tamamo Cross - OG', slug: 'tamamo-cross-og', type: 'LIMITED', color: '#a2d2ff' },
        { id: 'u-lim-073', name: 'TM Opera O - OG', slug: 'tm-opera-o-og', type: 'LIMITED', color: '#ffb703' },
        { id: 'u-lim-074', name: 'TM Opera O - New Year', slug: 'tm-opera-o-new-year', type: 'LIMITED', color: '#ff007f' },
        { id: 'u-lim-075', name: 'Tokai Teio - OG', slug: 'tokai-teio-og', type: 'LIMITED', color: '#3a86ff' },
        { id: 'u-lim-076', name: 'Tokai Teio - Anime Collab', slug: 'tokai-teio-anime-collab', type: 'LIMITED', color: '#d4af37' },
        { id: 'u-lim-077', name: 'Tosen Jordan - OG', slug: 'tosen-jordan-og', type: 'LIMITED', color: '#ff99c8' },
        { id: 'u-lim-078', name: 'Winning Ticket - Steampunk', slug: 'winning-ticket-steampunk', type: 'LIMITED', color: '#d4af37' },
        { id: 'u-lim-079', name: 'Yaeno Muteki - OG', slug: 'yaeno-muteki-og', type: 'LIMITED', color: '#ff4d6d' },
        { id: 'u-lim-080', name: 'Yukino Bijin - OG', slug: 'yukino-bijin-og', type: 'LIMITED', color: '#f4a261' }
    ];

    const ALL_UMAS = [...LIMITED_UMAS, ...FREE_UMAS];

    function renderUmaAvatarSVG(uma) {
        if (!uma) {
            return `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="50" fill="#1e293b"/>
                <text x="50" y="55" font-family="sans-serif" font-weight="bold" font-size="24" fill="#64748b" text-anchor="middle">?</text>
            </svg>`;
        }

        const color = uma.color || (uma.type === 'LIMITED' ? '#ffb703' : '#00f0ff');
        const initials = uma.name ? uma.name.split(' ').map(w => w[0]).slice(0, 2).join('') : 'U';
        const isLimited = uma.type === 'LIMITED';

        return `
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="grad-${uma.slug || 'uma'}" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stop-color="${color}" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#0a0f1d" stop-opacity="1"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#grad-${uma.slug || 'uma'})" stroke="${isLimited ? '#ffb703' : '#00f0ff'}" stroke-width="2"/>
            <polygon points="28,24 20,4 38,16" fill="${color}" opacity="0.9"/>
            <polygon points="72,24 80,4 62,16" fill="${color}" opacity="0.9"/>
            <polygon points="30,22 24,8 36,18" fill="#ffffff" opacity="0.4"/>
            <polygon points="70,22 76,8 64,18" fill="#ffffff" opacity="0.4"/>
            <circle cx="50" cy="30" r="7" fill="${isLimited ? '#ff007f' : '#00f0ff'}"/>
            <text x="50" y="65" font-family="Outfit, sans-serif" font-weight="900" font-size="24" fill="#ffffff" text-anchor="middle" letter-spacing="-1">${initials}</text>
        </svg>`;
    }

    // --------------------------------------------------------
    // 3. INDEXEDDB ENGINE
    // --------------------------------------------------------
    let dbInstance = null;

    function openDatabase() {
        if (dbInstance) {
            if (dbInstance.objectStoreNames.contains('players')) {
                return Promise.resolve(dbInstance);
            }
            try { dbInstance.close(); } catch (e) {}
            dbInstance = null;
        }

        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('tournaments')) db.createObjectStore('tournaments', { keyPath: 'id' });
                if (!db.objectStoreNames.contains('teams')) {
                    const ts = db.createObjectStore('teams', { keyPath: 'id' });
                    ts.createIndex('tournamentId', 'tournamentId', { unique: false });
                    ts.createIndex('teamNumber', 'teamNumber', { unique: false });
                }
                if (!db.objectStoreNames.contains('umas')) {
                    const us = db.createObjectStore('umas', { keyPath: 'id' });
                    us.createIndex('slug', 'slug', { unique: true });
                    us.createIndex('type', 'type', { unique: false });
                    us.createIndex('active', 'active', { unique: false });
                }
                if (!db.objectStoreNames.contains('teamSlots')) {
                    const ss = db.createObjectStore('teamSlots', { keyPath: 'id' });
                    ss.createIndex('teamId', 'teamId', { unique: false });
                    ss.createIndex('umaId', 'umaId', { unique: false });
                    ss.createIndex('slotType', 'slotType', { unique: false });
                }
                if (!db.objectStoreNames.contains('rerollEvents')) {
                    const rs = db.createObjectStore('rerollEvents', { keyPath: 'id' });
                    rs.createIndex('tournamentId', 'tournamentId', { unique: false });
                }
                if (!db.objectStoreNames.contains('tournamentEvents')) {
                    const es = db.createObjectStore('tournamentEvents', { keyPath: 'id' });
                    es.createIndex('tournamentId', 'tournamentId', { unique: false });
                }
                if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
                if (!db.objectStoreNames.contains('players')) {
                    const ps = db.createObjectStore('players', { keyPath: 'id' });
                    ps.createIndex('assignedTeamId', 'assignedTeamId', { unique: false });
                }
            };

            request.onsuccess = (event) => {
                dbInstance = event.target.result;
                if (!dbInstance.objectStoreNames.contains('players')) {
                    const curVer = dbInstance.version || 1;
                    dbInstance.close();
                    dbInstance = null;
                    const req2 = indexedDB.open(DB_NAME, curVer + 1);
                    req2.onupgradeneeded = (e2) => {
                        const db2 = e2.target.result;
                        if (!db2.objectStoreNames.contains('players')) {
                            const ps = db2.createObjectStore('players', { keyPath: 'id' });
                            ps.createIndex('assignedTeamId', 'assignedTeamId', { unique: false });
                        }
                    };
                    req2.onsuccess = (e2) => {
                        dbInstance = e2.target.result;
                        resolve(dbInstance);
                    };
                    req2.onerror = (e2) => reject(e2.target.error);
                    return;
                }
                resolve(dbInstance);
            };

            request.onerror = (event) => reject(event.target.error);
        });
    }

    async function getAllFromStore(storeName) {
        const db = await openDatabase();
        if (!db.objectStoreNames.contains(storeName)) return [];
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readonly');
            const req = tx.objectStore(storeName).getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
    }

    async function getFromStore(storeName, key) {
        const db = await openDatabase();
        if (!db.objectStoreNames.contains(storeName)) return null;
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readonly');
            const req = tx.objectStore(storeName).get(key);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
    }

    async function putToStore(storeName, item) {
        let db = await openDatabase();
        if (!db.objectStoreNames.contains(storeName)) {
            if (dbInstance) { try { dbInstance.close(); } catch(e){} dbInstance = null; }
            db = await openDatabase();
        }
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).put(item);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function bulkPutToStore(storeName, items) {
        let db = await openDatabase();
        if (!db.objectStoreNames.contains(storeName)) {
            if (dbInstance) { try { dbInstance.close(); } catch(e){} dbInstance = null; }
            db = await openDatabase();
        }
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            items.forEach(item => store.put(item));
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => reject(tx.error);
        });
    }

    async function clearStore(storeName) {
        const db = await openDatabase();
        if (!db.objectStoreNames.contains(storeName)) return true;
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).clear();
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    }

    // --------------------------------------------------------
    // 4. DATABASE SERVICE LOGIC
    // --------------------------------------------------------
    const DEFAULT_OFFICIAL_SEED_DATA = [
        {
            teamNum: 1,
            players: ['andreadoria', 'ofido', 'botanmerih'],
            limUmas: ['Tamamo Cross - OG', 'Fine Motion - OG', 'Oguri Cap - OG', 'Haru Urara - New Year'],
            freeUmas: ['Vodka - OG', 'Super Creek - OG']
        },
        {
            teamNum: 2,
            players: ['serajf3', 'the_real_adocado', 'nesnt'],
            limUmas: ['Fine Motion - Wedding', 'Taiki Shuttle - Camping', 'Inari One - OG', 'Mejiro Dober - Camping'],
            freeUmas: ['Winning Ticket - OG', 'King Halo - OG']
        },
        {
            teamNum: 3,
            players: ['vactions.young', 'just_a_goblin', 'lonesxii'],
            limUmas: ['Narita Brian - OG', 'Sweep Tosho - OG', 'Ines Fujin - OG', 'Mejiro McQueen - Anime Collab'],
            freeUmas: ['King Halo - OG', 'Matikanetannhauser - OG']
        },
        {
            teamNum: 4,
            players: ['zowdie', 'shirakaminep', '.swiq'],
            limUmas: ['Kitasan Black - OG', 'Curren Chan - OG', 'Grass Wonder - Fantasy', 'Mejiro Palmer - OG'],
            freeUmas: ['Sakura Bakushin O - OG', 'Daiwa Scarlet - OG']
        },
        {
            teamNum: 5,
            players: ['tiddledoo', 'himehime', 'mythlols'],
            limUmas: ['Mejiro McQueen - OG', 'Super Creek - Halloween', 'Special Week - Commander', 'Nishino Flower - OG'],
            freeUmas: ['Sakura Bakushin O - OG', 'Matikanefukukitaru - OG']
        },
        {
            teamNum: 6,
            players: ['torigoo', 'kingggg98', 'kishiyuyu'],
            limUmas: ['Bamboo Memory - OG', 'Biwa Hayahide - OG', 'Eishin Flash - Valentine', 'Winning Ticket - Steampunk'],
            freeUmas: ['Gold Ship - OG', 'Matikanetannhauser - OG']
        },
        {
            teamNum: 7,
            players: ['potatosayo', 'aria_rest', 'OmnipOllO'],
            limUmas: ['Smart Falcon - Grand Concert', 'TM Opera O - OG', 'Narita Taishin - OG', 'Air Shakur - OG'],
            freeUmas: ['Matikanetannhauser - OG', 'Agnes Tachyon - OG']
        },
        {
            teamNum: 8,
            players: ['alkopoligami', '_casual1', 'vgricka'],
            limUmas: ['Symboli Rudolf - Festival', 'Taiki Shuttle - OG', 'Tokai Teio - Anime Collab', 'Oguri Cap - Christmas'],
            freeUmas: ['Winning Ticket - OG', 'Grass Wonder - OG']
        },
        {
            teamNum: 9,
            players: ['_cyrus29', 'parodox2195', 'soul.93'],
            limUmas: ['Sakura Chiyono O - OG', 'Admire Vega - OG', 'Gold Ship - Summer', 'Maruzensky - Summer'],
            freeUmas: ['Matikanetannhauser - OG', 'Sakura Bakushin O - OG']
        },
        {
            teamNum: 10,
            players: ['mickey1509', 'nobreadeatlead', 'Ericofficially'],
            limUmas: ['Curren Chan - Wedding', 'Hishi Amazon - OG', 'Kawakami Princess - OG', 'Special Week - Summer'],
            freeUmas: ['Haru Urara - OG', 'El Condor Pasa - OG']
        }
    ];

    async function loadOfficialExcelSeedData() {
        await openDatabase();

        await clearStore('teams');
        await clearStore('teamSlots');
        await clearStore('players');

        const tournament = {
            id: DEFAULT_TOURNAMENT_ID,
            name: 'Umanity Hai 2026',
            status: 'ACTIVE',
            rerollMode: 'UNLIMITED',
            rerollLimit: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        await putToStore('tournaments', tournament);

        const umas = await getAllFromStore('umas');
        const umasMapByName = new Map(umas.map(u => [u.name.toLowerCase().trim(), u]));

        const teams = [];
        const slots = [];
        const players = [];

        DEFAULT_OFFICIAL_SEED_DATA.forEach(d => {
            const teamId = `team-${d.teamNum}`;
            teams.push({
                id: teamId,
                tournamentId: DEFAULT_TOURNAMENT_ID,
                name: `Team ${String(d.teamNum).padStart(2, '0')}`,
                teamNumber: d.teamNum,
                players: d.players,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });

            d.players.forEach((pName, pIdx) => {
                players.push({
                    id: `player-seed-${d.teamNum}-${pIdx + 1}`,
                    name: pName,
                    assignedTeamId: teamId,
                    createdAt: new Date().toISOString()
                });
            });

            d.limUmas.forEach((umaName, idx) => {
                const uObj = umasMapByName.get(umaName.toLowerCase().trim());
                slots.push({
                    id: `slot-${teamId}-lim-${idx}`,
                    teamId: teamId,
                    umaId: uObj ? uObj.id : null,
                    slotType: 'LIMITED',
                    slotIndex: idx,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                });
            });

            d.freeUmas.forEach((umaName, idx) => {
                const uObj = umasMapByName.get(umaName.toLowerCase().trim());
                slots.push({
                    id: `slot-${teamId}-free-${idx}`,
                    teamId: teamId,
                    umaId: uObj ? uObj.id : null,
                    slotType: 'FREE',
                    slotIndex: idx,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                });
            });
        });

        await bulkPutToStore('teams', teams);
        await bulkPutToStore('teamSlots', slots);
        await bulkPutToStore('players', players);

        return { tournament, teams, slots, players };
    }

    async function initDatabaseService() {
        await openDatabase();

        const ALL_UMAS = [...LIMITED_UMAS, ...FREE_UMAS];
        const existingUmas = await getAllFromStore('umas');

        if (!existingUmas || existingUmas.length === 0) {
            const umasCatalog = ALL_UMAS.map(u => ({
                ...u,
                active: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }));
            await bulkPutToStore('umas', umasCatalog);
        }

        let tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        if (!tournament) {
            console.log("Initializing local IndexedDB with official Excel seed dataset...");
            await loadOfficialExcelSeedData();
            tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        }

        return tournament;
    }

    async function fetchTournamentOverview() {
        await initDatabaseService();
        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        const teams = await getAllFromStore('teams');
        const slots = await getAllFromStore('teamSlots');
        const umas = await getAllFromStore('umas');
        const players = await getAllFromStore('players');

        let updated = false;
        teams.forEach(t => {
            if (t.name && t.name.includes(' — ')) {
                t.name = t.name.split(' — ')[0].trim();
                updated = true;
            }
        });
        if (updated) {
            await bulkPutToStore('teams', teams);
        }

        teams.sort((a, b) => a.teamNumber - b.teamNumber);
        return { tournament, teams, slots, umas, players };
    }

    async function createNewTeam() {
        await openDatabase();
        const teams = await getAllFromStore('teams');
        teams.sort((a, b) => a.teamNumber - b.teamNumber);
        const nextNum = teams.length + 1;
        const teamId = `team-${Date.now()}`;
        const newTeam = {
            id: teamId,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            name: `Team ${String(nextNum).padStart(2, '0')}`,
            teamNumber: nextNum,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        await putToStore('teams', newTeam);

        const slots = [];
        for (let idx = 0; idx < 4; idx++) {
            slots.push({
                id: `slot-${teamId}-lim-${idx}`,
                teamId: teamId,
                umaId: null,
                slotType: 'LIMITED',
                slotIndex: idx,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
        }
        for (let idx = 0; idx < 2; idx++) {
            slots.push({
                id: `slot-${teamId}-free-${idx}`,
                teamId: teamId,
                umaId: null,
                slotType: 'FREE',
                slotIndex: idx,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
        }
        await bulkPutToStore('teamSlots', slots);
        return { team: newTeam };
    }

    async function removeLastTeam() {
        await openDatabase();
        const teams = await getAllFromStore('teams');
        if (teams.length <= 1) {
            throw new Error("Cannot delete the last team! At least 1 team is required.");
        }
        teams.sort((a, b) => a.teamNumber - b.teamNumber);
        const teamToDelete = teams[teams.length - 1];

        const slots = await getAllFromStore('teamSlots');
        const remainingSlots = slots.filter(s => s.teamId !== teamToDelete.id);
        await clearStore('teamSlots');
        await bulkPutToStore('teamSlots', remainingSlots);

        const db = await openDatabase();
        await new Promise((resolve, reject) => {
            const tx = db.transaction('teams', 'readwrite');
            const req = tx.objectStore('teams').delete(teamToDelete.id);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });

        const players = await getAllFromStore('players');
        players.forEach(p => {
            if (p.assignedTeamId === teamToDelete.id) {
                p.assignedTeamId = null;
            }
        });
        await bulkPutToStore('players', players);

        return { deletedTeam: teamToDelete };
    }

    async function getEventHistory() {
        await openDatabase();
        const events = await getAllFromStore('tournamentEvents');
        return events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    async function rerollLimitedSlot(slotId) {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        const slot = slots.find(s => s.id === slotId);
        if (!slot || slot.slotType !== 'LIMITED') throw new Error("Invalid slot for Limited Reroll.");

        const teams = await getAllFromStore('teams');
        const team = teams.find(t => t.id === slot.teamId);
        const umas = await getAllFromStore('umas');

        const oldUma = umas.find(u => u.id === slot.umaId) || { id: null, name: 'Empty' };

        const ownedLimitedIds = slots
            .filter(s => s.slotType === 'LIMITED' && s.umaId)
            .map(s => s.umaId);

        const availableLimitedPool = umas.filter(u => u.type === 'LIMITED' && u.active && !ownedLimitedIds.includes(u.id));

        if (availableLimitedPool.length === 0) {
            throw new Error("No available Limited Umas remaining in shared pool for reroll!");
        }

        const newUma = availableLimitedPool[Math.floor(Math.random() * availableLimitedPool.length)];

        slot.umaId = newUma.id;
        slot.updatedAt = new Date().toISOString();
        await putToStore('teamSlots', slot);

        const timestamp = new Date().toISOString();
        await putToStore('rerollEvents', {
            id: `reroll-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: team.id,
            slotId: slot.id,
            slotType: 'LIMITED',
            oldUmaId: oldUma.id,
            newUmaId: newUma.id,
            timestamp
        });

        await putToStore('tournamentEvents', {
            id: `evt-lim-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: team.id,
            eventType: 'LIMITED_REROLL',
            metadata: {
                team_name: team.name,
                slot_index: slot.slotIndex,
                old_uma: oldUma.name,
                new_uma: newUma.name,
                new_uma_slug: newUma.slug
            },
            timestamp
        });

        return { success: true, slotId: slot.id, oldUma, newUma };
    }

    async function rerollFreeSlot(slotId) {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        const slot = slots.find(s => s.id === slotId);
        if (!slot || slot.slotType !== 'FREE') throw new Error("Invalid slot for Free Reroll.");

        const teams = await getAllFromStore('teams');
        const team = teams.find(t => t.id === slot.teamId);
        const umas = await getAllFromStore('umas');

        const oldUma = umas.find(u => u.id === slot.umaId) || { id: null, name: 'Empty' };

        const activeFreeUmas = umas.filter(u => u.type === 'FREE' && u.active);
        if (activeFreeUmas.length === 0) throw new Error("No active Free Umas in catalog.");

        const newUma = activeFreeUmas[Math.floor(Math.random() * activeFreeUmas.length)];

        slot.umaId = newUma.id;
        slot.updatedAt = new Date().toISOString();
        await putToStore('teamSlots', slot);

        const timestamp = new Date().toISOString();
        await putToStore('rerollEvents', {
            id: `reroll-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: team.id,
            slotId: slot.id,
            slotType: 'FREE',
            oldUmaId: oldUma.id,
            newUmaId: newUma.id,
            timestamp
        });

        await putToStore('tournamentEvents', {
            id: `evt-free-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: team.id,
            eventType: 'FREE_REROLL',
            metadata: {
                team_name: team.name,
                slot_index: slot.slotIndex,
                old_uma: oldUma.name,
                new_uma: newUma.name,
                new_uma_slug: newUma.slug
            },
            timestamp
        });

        return { success: true, slotId: slot.id, oldUma, newUma };
    }

    async function executeRandomInitialDraw() {
        await openDatabase();
        const teams = await getAllFromStore('teams');
        const slots = await getAllFromStore('teamSlots');
        const umas = await getAllFromStore('umas');

        const activeLimitedUmas = umas.filter(u => u.type === 'LIMITED' && u.active);
        const activeFreeUmas = umas.filter(u => u.type === 'FREE' && u.active);

        if (activeLimitedUmas.length < (teams.length * 4)) {
            throw new Error(`Insufficient Limited Umas in catalog! Requires at least ${teams.length * 4} active Limited Umas.`);
        }

        const shuffledLimited = [...activeLimitedUmas].sort(() => 0.5 - Math.random());
        let limIndex = 0;

        teams.sort((a, b) => a.teamNumber - b.teamNumber).forEach(team => {
            for (let i = 0; i < 4; i++) {
                const slot = slots.find(s => s.teamId === team.id && s.slotType === 'LIMITED' && s.slotIndex === i);
                if (slot) {
                    slot.umaId = shuffledLimited[limIndex++].id;
                    slot.updatedAt = new Date().toISOString();
                }
            }
            for (let i = 0; i < 2; i++) {
                const slot = slots.find(s => s.teamId === team.id && s.slotType === 'FREE' && s.slotIndex === i);
                if (slot) {
                    const randomFree = activeFreeUmas[Math.floor(Math.random() * activeFreeUmas.length)];
                    slot.umaId = randomFree.id;
                    slot.updatedAt = new Date().toISOString();
                }
            }
        });

        await bulkPutToStore('teamSlots', slots);

        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        tournament.status = 'INITIAL_DRAW';
        tournament.updatedAt = new Date().toISOString();
        await putToStore('tournaments', tournament);

        await putToStore('tournamentEvents', {
            id: `evt-draw-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: null,
            eventType: 'INITIAL_DRAW_RANDOM',
            metadata: { info: `Random initial draw completed for ${teams.length} teams` },
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    async function manualAssignSlot(slotId, umaId) {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        const slot = slots.find(s => s.id === slotId);
        if (!slot) throw new Error("Slot not found");

        if (slot.slotType === 'LIMITED' && umaId) {
            const isAlreadyAssigned = slots.some(s => s.slotType === 'LIMITED' && s.umaId === umaId && s.id !== slotId);
            if (isAlreadyAssigned) {
                throw new Error("This Limited Uma is already assigned to another team! Limited Umas must be unique.");
            }
        }

        slot.umaId = umaId || null;
        slot.updatedAt = new Date().toISOString();
        await putToStore('teamSlots', slot);
        return { success: true };
    }

    async function resetInitialDraw() {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        slots.forEach(slot => {
            slot.umaId = null;
            slot.updatedAt = new Date().toISOString();
        });
        await bulkPutToStore('teamSlots', slots);

        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        tournament.status = 'SETUP';
        tournament.updatedAt = new Date().toISOString();
        await putToStore('tournaments', tournament);

        await putToStore('tournamentEvents', {
            id: `evt-reset-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: null,
            eventType: 'INITIAL_DRAW_RESET',
            metadata: { info: 'Initial rosters reset by Administrator' },
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    async function lockInitialPools() {
        await openDatabase();
        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        tournament.status = 'ACTIVE';
        tournament.updatedAt = new Date().toISOString();
        await putToStore('tournaments', tournament);

        await putToStore('tournamentEvents', {
            id: `evt-lock-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: null,
            eventType: 'INITIAL_DRAW_LOCKED',
            metadata: { info: 'Initial pools locked by Administrator. Reroll phase is now ACTIVE.' },
            timestamp: new Date().toISOString()
        });

        return { success: true, status: 'ACTIVE' };
    }

    async function createTeam(teamName) {
        await openDatabase();
        const teams = await getAllFromStore('teams');
        const nextTeamNumber = teams.length + 1;
        const teamId = `team-${Date.now()}`;

        const newTeam = {
            id: teamId,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            name: teamName || `Team ${String(nextTeamNumber).padStart(2, '0')}`,
            teamNumber: nextTeamNumber,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await putToStore('teams', newTeam);

        const newSlots = [];
        for (let idx = 0; idx < 4; idx++) {
            newSlots.push({
                id: `slot-${teamId}-lim-${idx}`,
                teamId: teamId,
                umaId: null,
                slotType: 'LIMITED',
                slotIndex: idx,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
        }
        for (let idx = 0; idx < 2; idx++) {
            newSlots.push({
                id: `slot-${teamId}-free-${idx}`,
                teamId: teamId,
                umaId: null,
                slotType: 'FREE',
                slotIndex: idx,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
        }

        await bulkPutToStore('teamSlots', newSlots);

        await putToStore('tournamentEvents', {
            id: `evt-team-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: teamId,
            eventType: 'TEAM_ADDED',
            metadata: { info: `Added new team: ${newTeam.name} (#${nextTeamNumber})` },
            timestamp: new Date().toISOString()
        });

        return { success: true, team: newTeam };
    }

    async function saveUmaToCatalog(umaData) {
        await openDatabase();
        umaData.updatedAt = new Date().toISOString();
        if (!umaData.id) {
            umaData.id = `u-custom-${Date.now()}`;
            umaData.createdAt = new Date().toISOString();
        }
        await putToStore('umas', umaData);
        return { success: true, uma: umaData };
    }

    async function toggleUmaActiveStatus(umaId) {
        await openDatabase();
        const uma = await getFromStore('umas', umaId);
        if (!uma) throw new Error("Character not found");
        uma.active = !uma.active;
        uma.updatedAt = new Date().toISOString();
        await putToStore('umas', uma);
        return { success: true, active: uma.active };
    }

    async function switchUmaType(umaId, newType) {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        if (slots.some(s => s.umaId === umaId)) {
            throw new Error("Cannot change pool type of a character currently assigned to a team slot. Release it first!");
        }
        const uma = await getFromStore('umas', umaId);
        if (!uma) throw new Error("Character not found");
        uma.type = newType;
        uma.updatedAt = new Date().toISOString();
        await putToStore('umas', uma);
        return { success: true, type: newType };
    }

    async function forceReleaseLimitedUma(umaId) {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        const assignedSlot = slots.find(s => s.umaId === umaId);
        if (assignedSlot) {
            assignedSlot.umaId = null;
            assignedSlot.updatedAt = new Date().toISOString();
            await putToStore('teamSlots', assignedSlot);
        }
        const uma = await getFromStore('umas', umaId);
        await putToStore('tournamentEvents', {
            id: `evt-release-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: assignedSlot ? assignedSlot.teamId : null,
            eventType: 'UMA_RELEASED',
            metadata: { info: `Admin force-released ${uma ? uma.name : 'Uma'} back to available pool` },
            timestamp: new Date().toISOString()
        });
        return { success: true };
    }

    async function deleteUmaFromCatalog(umaId) {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        if (slots.some(s => s.umaId === umaId)) {
            throw new Error("Cannot delete a character currently assigned to a team slot. Release it first!");
        }
        const db = await openDatabase();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('umas', 'readwrite');
            const req = tx.objectStore('umas').delete(umaId);
            req.onsuccess = () => resolve({ success: true });
            req.onerror = () => reject(req.error);
        });
    }

    async function updateTournamentSettings(rerollMode, rerollLimit) {
        await openDatabase();
        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        tournament.rerollMode = rerollMode;
        tournament.rerollLimit = rerollLimit ? parseInt(rerollLimit, 10) : null;
        tournament.updatedAt = new Date().toISOString();
        await putToStore('tournaments', tournament);
        return { success: true };
    }

    async function resetTournamentData() {
        await openDatabase();
        await clearStore('tournaments');
        await clearStore('teams');
        await clearStore('umas');
        await clearStore('teamSlots');
        await clearStore('rerollEvents');
        await clearStore('tournamentEvents');
        await clearStore('settings');

        return await initDatabaseService();
    }

    async function exportBackupJSON() {
        await openDatabase();
        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        const teams = await getAllFromStore('teams');
        const umas = await getAllFromStore('umas');
        const teamSlots = await getAllFromStore('teamSlots');
        const rerollEvents = await getAllFromStore('rerollEvents');
        const tournamentEvents = await getAllFromStore('tournamentEvents');
        const settings = await getAllFromStore('settings');

        const backup = {
            version: 1,
            exportedAt: new Date().toISOString(),
            app: 'UmaMusumeTournament',
            data: { tournament, teams, umas, teamSlots, rerollEvents, tournamentEvents, settings }
        };
        return JSON.stringify(backup, null, 2);
    }

    async function importBackupJSON(jsonString) {
        let parsed = null;
        try { parsed = JSON.parse(jsonString); } catch (e) { throw new Error("Invalid JSON format."); }

        if (!parsed || parsed.app !== 'UmaMusumeTournament' || !parsed.data) throw new Error("Invalid backup structure.");

        const { tournament, teams, umas, teamSlots, rerollEvents, tournamentEvents, settings } = parsed.data;

        await openDatabase();
        await clearStore('tournaments');
        await clearStore('teams');
        await clearStore('umas');
        await clearStore('teamSlots');
        await clearStore('rerollEvents');
        await clearStore('tournamentEvents');
        await clearStore('settings');

        await putToStore('tournaments', tournament);
        await bulkPutToStore('teams', teams);
        await bulkPutToStore('umas', umas);
        await bulkPutToStore('teamSlots', teamSlots);
        if (rerollEvents && rerollEvents.length > 0) await bulkPutToStore('rerollEvents', rerollEvents);
        if (tournamentEvents && tournamentEvents.length > 0) await bulkPutToStore('tournamentEvents', tournamentEvents);
        if (settings && settings.length > 0) await bulkPutToStore('settings', settings);

        return { success: true };
    }

    // --------------------------------------------------------
    // 4.5. PLAYER DATABASE & RANDOM ASSIGNMENT SERVICES
    // --------------------------------------------------------
    async function addPlayer(name) {
        if (!name || !name.trim()) throw new Error("Player name cannot be empty.");
        await openDatabase();

        const player = {
            id: `player-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            name: name.trim(),
            assignedTeamId: null,
            createdAt: new Date().toISOString()
        };
        await putToStore('players', player);
        return player;
    }

    async function addBulkPlayers(namesArray) {
        if (!namesArray || namesArray.length === 0) return [];
        await openDatabase();

        const players = namesArray.map((n, idx) => ({
            id: `player-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
            name: n.trim(),
            assignedTeamId: null,
            createdAt: new Date().toISOString()
        })).filter(p => p.name.length > 0);

        if (players.length > 0) {
            await bulkPutToStore('players', players);
        }
        return players;
    }

    async function deletePlayer(playerId) {
        const db = await openDatabase();
        if (!db.objectStoreNames.contains('players')) return;

        const player = await getFromStore('players', playerId);
        if (player && player.assignedTeamId) {
            const team = await getFromStore('teams', player.assignedTeamId);
            if (team && team.players) {
                team.players = team.players.filter(name => name !== player.name);
                await putToStore('teams', team);
            }
        }

        return new Promise((resolve, reject) => {
            const tx = db.transaction('players', 'readwrite');
            const req = tx.objectStore('players').delete(playerId);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    }

    async function randomlyAssignPlayersToTeams() {
        await openDatabase();

        const players = await getAllFromStore('players');
        const teams = await getAllFromStore('teams');

        if (!players || players.length === 0) {
            throw new Error("No players registered in database! Add player names first.");
        }
        if (!teams || teams.length === 0) {
            throw new Error("No teams available in database.");
        }

        const shuffled = [...players];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        teams.forEach(t => t.players = []);
        players.forEach(p => p.assignedTeamId = null);

        let playerIdx = 0;
        teams.forEach(team => {
            team.players = [];
            for (let slot = 0; slot < 3; slot++) {
                if (playerIdx < shuffled.length) {
                    const assignedPlayer = shuffled[playerIdx];
                    assignedPlayer.assignedTeamId = team.id;
                    team.players.push(assignedPlayer.name);
                    playerIdx++;
                }
            }
        });

        await bulkPutToStore('players', players);
        await bulkPutToStore('teams', teams);

        await putToStore('tournamentEvents', {
            id: `evt-${Date.now()}`,
            tournamentId: DEFAULT_TOURNAMENT_ID,
            teamId: null,
            eventType: 'PLAYERS_RANDOMIZED',
            metadata: { info: `Randomly assigned 3 players per team (${playerIdx} total assigned)` },
            timestamp: new Date().toISOString()
        });

        return { teams, players, totalAssigned: playerIdx };
    }

    async function clearPlayerAssignments() {
        await openDatabase();
        const players = await getAllFromStore('players');
        const teams = await getAllFromStore('teams');

        players.forEach(p => p.assignedTeamId = null);
        teams.forEach(t => t.players = []);

        await bulkPutToStore('players', players);
        await bulkPutToStore('teams', teams);
    }

    async function assignManualTeamSquad(teamId, playerNamesArray) {
        await openDatabase();

        const teams = await getAllFromStore('teams');
        const team = teams.find(t => t.id === teamId);
        if (!team) throw new Error("Team not found.");

        const cleanedNames = playerNamesArray.map(n => n.trim()).filter(Boolean);
        if (cleanedNames.length === 0) throw new Error("Please enter at least 1 player name.");

        team.players = cleanedNames;
        await putToStore('teams', team);

        const players = await getAllFromStore('players');
        for (const name of cleanedNames) {
            let p = players.find(x => x.name.toLowerCase() === name.toLowerCase());
            if (!p) {
                p = {
                    id: `player-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
                    name: name,
                    assignedTeamId: teamId,
                    createdAt: new Date().toISOString()
                };
                players.push(p);
                await putToStore('players', p);
            } else {
                p.assignedTeamId = teamId;
                await putToStore('players', p);
            }
        }

        return { team, players: cleanedNames };
    }

    async function assignPlayerToTeam(playerId, teamId) {
        await openDatabase();

        const players = await getAllFromStore('players');
        const player = players.find(p => p.id === playerId);
        if (!player) throw new Error("Player not found.");

        const teams = await getAllFromStore('teams');

        if (player.assignedTeamId) {
            const oldTeam = teams.find(t => t.id === player.assignedTeamId);
            if (oldTeam && oldTeam.players) {
                oldTeam.players = oldTeam.players.filter(n => n !== player.name);
                await putToStore('teams', oldTeam);
            }
        }

        player.assignedTeamId = teamId || null;
        await putToStore('players', player);

        if (teamId) {
            const newTeam = teams.find(t => t.id === teamId);
            if (newTeam) {
                if (!newTeam.players) newTeam.players = [];
                if (!newTeam.players.includes(player.name)) {
                    newTeam.players.push(player.name);
                }
                await putToStore('teams', newTeam);
            }
        }

        return { player };
    }

    async function bulkClearPlayers() {
        await openDatabase();
        await clearStore('players');
        const teams = await getAllFromStore('teams');
        teams.forEach(t => t.players = []);
        await bulkPutToStore('teams', teams);
        return { success: true };
    }

    async function bulkClearRosters() {
        await openDatabase();
        const slots = await getAllFromStore('teamSlots');
        slots.forEach(s => {
            s.umaId = null;
            s.updatedAt = new Date().toISOString();
        });
        await bulkPutToStore('teamSlots', slots);

        const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
        if (tournament) {
            tournament.status = 'SETUP';
            tournament.updatedAt = new Date().toISOString();
            await putToStore('tournaments', tournament);
        }
        return { success: true };
    }

    async function bulkClearHistory() {
        await openDatabase();
        await clearStore('tournamentEvents');
        await clearStore('rerollEvents');
        return { success: true };
    }

    // --------------------------------------------------------
    // 5. REROLL MODAL UI & SHUFFLE SEQUENCE
    // --------------------------------------------------------
    let activeRerollCallback = null;

    function initRerollModal() {
        let backdrop = document.getElementById('reroll-modal-backdrop');
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.id = 'reroll-modal-backdrop';
            backdrop.className = 'modal-backdrop';
            backdrop.innerHTML = `
                <div class="modal-card">
                    <div class="modal-header">
                        <h3 id="modal-title">Reroll Confirmation</h3>
                        <span class="badge" id="modal-type-badge">LIMITED</span>
                    </div>
                    <div class="modal-body" id="modal-body"></div>
                    <div class="modal-actions" id="modal-actions">
                        <button class="btn btn-secondary" id="modal-cancel-btn">Cancel</button>
                        <button class="btn btn-gold" id="modal-confirm-btn">Reroll</button>
                    </div>
                </div>
            `;
            document.body.appendChild(backdrop);
        }

        const cancelBtn = document.getElementById('modal-cancel-btn');
        if (cancelBtn) cancelBtn.onclick = () => closeRerollModal();
    }

    function closeRerollModal() {
        const backdrop = document.getElementById('reroll-modal-backdrop');
        if (backdrop) backdrop.classList.remove('open');
    }

    function openRerollConfirmation({ slotId, slotType, currentUma, teamName, onComplete }) {
        initRerollModal();
        activeRerollCallback = onComplete;

        const backdrop = document.getElementById('reroll-modal-backdrop');
        const titleEl = document.getElementById('modal-title');
        const badgeEl = document.getElementById('modal-type-badge');
        const bodyEl = document.getElementById('modal-body');
        const actionsEl = document.getElementById('modal-actions');

        // Always reset modal-actions buttons on every open
        actionsEl.innerHTML = `
            <button class="btn btn-secondary" id="modal-cancel-btn">Cancel</button>
            <button class="btn btn-gold" id="modal-confirm-btn">Reroll</button>
        `;

        const cancelBtn = document.getElementById('modal-cancel-btn');
        if (cancelBtn) cancelBtn.onclick = () => closeRerollModal();

        const confirmBtn = document.getElementById('modal-confirm-btn');

        const isLimited = slotType === 'LIMITED';
        const umaName = currentUma ? currentUma.name : 'Empty Slot';

        titleEl.innerText = `REROLL ${umaName.toUpperCase()}?`;
        badgeEl.className = `badge ${isLimited ? 'badge-limited' : 'badge-free'}`;
        badgeEl.innerText = isLimited ? 'LIMITED REROLL' : 'FREE REROLL';

        bodyEl.innerHTML = `
            <div style="text-align: center; padding: 10px 0;">
                <div class="uma-detail-portrait" style="margin: 0 auto 16px auto; width: 90px; height: 90px;">
                    <div class="uma-detail-portrait-inner">
                        ${renderUmaAvatarSVG(currentUma)}
                    </div>
                </div>
                <p style="color: var(--text-main); font-weight: 700; font-size: 1.1rem;">${umaName}</p>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 8px;">
                    ${isLimited 
                        ? `<strong>${umaName}</strong> will return to the shared Limited Pool.<br>A new Limited Uma will be randomly assigned.` 
                        : `A new Free Uma will be randomly assigned to <strong>${teamName}</strong>.`}
                </p>
            </div>
        `;

        actionsEl.style.display = 'flex';
        confirmBtn.className = `btn ${isLimited ? 'btn-gold' : 'btn-primary'}`;
        confirmBtn.innerText = 'REROLL NOW';

        confirmBtn.onclick = async () => {
            await startRerollShuffleSequence({ slotId, slotType, teamName });
        };

        backdrop.classList.add('open');
    }

    async function startRerollShuffleSequence({ slotId, slotType, teamName }) {
        const bodyEl = document.getElementById('modal-body');
        const actionsEl = document.getElementById('modal-actions');
        actionsEl.style.display = 'none';

        const isLimited = slotType === 'LIMITED';
        const candidatePool = ALL_UMAS.filter(u => u.type === slotType);

        bodyEl.innerHTML = `
            <div class="reroll-stage">
                <p style="font-family: var(--font-display); font-weight: 800; color: var(--primary-cyan); letter-spacing: 2px; margin-bottom: 12px;" class="pulse-glow">
                    REROLLING...
                </p>
                <div class="reroll-slot-frame ${isLimited ? 'gold' : ''}">
                    <div id="shuffle-avatar-container" class="anim-shuffle" style="width: 100%; height: 100%;">
                        ${renderUmaAvatarSVG(candidatePool[0])}
                    </div>
                </div>
                <div id="shuffle-name" class="reroll-uma-title" style="font-size: 1.2rem; color: var(--text-muted);">
                    Selecting...
                </div>
            </div>
        `;

        let shuffleCounter = 0;
        const shuffleInterval = setInterval(() => {
            const randomUma = candidatePool[Math.floor(Math.random() * candidatePool.length)];
            const avatarContainer = document.getElementById('shuffle-avatar-container');
            const nameContainer = document.getElementById('shuffle-name');

            if (avatarContainer && nameContainer) {
                avatarContainer.innerHTML = renderUmaAvatarSVG(randomUma);
                nameContainer.innerText = randomUma.name;
            }
            shuffleCounter++;
        }, 90);

        try {
            let result = null;
            if (isLimited) {
                result = await rerollLimitedSlot(slotId);
            } else {
                result = await rerollFreeSlot(slotId);
            }

            setTimeout(() => {
                clearInterval(shuffleInterval);
                revealRerollResult(result.newUma, isLimited);
            }, Math.max(1400 - (shuffleCounter * 90), 1400));

        } catch (err) {
            clearInterval(shuffleInterval);
            bodyEl.innerHTML = `
                <div style="text-align: center; color: #ff4d5e; padding: 20px;">
                    <p style="font-weight: 700; font-size: 1.1rem; margin-bottom: 10px;">Reroll Failed</p>
                    <p style="font-size: 0.9rem;">${err.message || 'Database error occurred'}</p>
                    <button class="btn btn-secondary btn-sm" style="margin-top: 16px;" onclick="document.getElementById('reroll-modal-backdrop').classList.remove('open')">Close</button>
                </div>
            `;
        }
    }

    function revealRerollResult(newUma, isLimited) {
        const bodyEl = document.getElementById('modal-body');
        const actionsEl = document.getElementById('modal-actions');

        bodyEl.innerHTML = `
            <div class="reroll-stage">
                <p style="font-family: var(--font-display); font-weight: 900; color: ${isLimited ? '#ffb703' : '#00f0ff'}; letter-spacing: 2px; margin-bottom: 12px;" class="anim-reveal">
                    ✨ NEW UMA REVEALED ✨
                </p>
                <div class="reroll-slot-frame ${isLimited ? 'gold' : ''} anim-reveal">
                    <div style="width: 100%; height: 100%;">
                        ${renderUmaAvatarSVG(newUma)}
                    </div>
                </div>
                <div class="reroll-uma-title anim-reveal">
                    ${(newUma.name || 'Uma').toUpperCase()}
                </div>
                <span class="badge ${isLimited ? 'badge-limited' : 'badge-free'}" style="margin-top: 8px;">
                    ${isLimited ? 'LIMITED UMA' : 'FREE UMA'}
                </span>
            </div>
        `;

        actionsEl.style.display = 'flex';
        actionsEl.innerHTML = `
            <button class="btn btn-primary" id="modal-done-btn" style="width: 100%;">ACCEPT RESULT</button>
        `;

        document.getElementById('modal-done-btn').onclick = () => {
            closeRerollModal();
            if (activeRerollCallback) activeRerollCallback(newUma);
        };
    }

    // --------------------------------------------------------
    // 6. UI RENDERERS (TEAMS, DRAW, HISTORY, BACKUP)
    // --------------------------------------------------------
    function updateNavbarAuthUI() {
        const userContainer = document.getElementById('nav-user-container');
        if (!userContainer) return;
        userContainer.innerHTML = `
            <span class="badge badge-limited" title="Single Administrator Mode (IndexedDB)">
                ⚡ ADMIN MODE
            </span>
        `;
    }

    function renderTeamsOverviewGrid(teams, slots, umas, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (!teams || teams.length === 0) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No teams initialized in database.</div>`;
            return;
        }

        const umasMap = new Map((umas || ALL_UMAS).map(u => [u.id, u]));

        container.innerHTML = teams.map(team => {
            const teamSlots = slots.filter(s => s.teamId === team.id);
            const limitedSlots = teamSlots.filter(s => s.slotType === 'LIMITED').sort((a,b) => a.slotIndex - b.slotIndex);
            const freeSlots = teamSlots.filter(s => s.slotType === 'FREE').sort((a,b) => a.slotIndex - b.slotIndex);

            const isSubfolder = window.location.pathname.includes('/pages/');
            const teamUrl = isSubfolder ? `team.html?id=${team.id}` : `pages/team.html?id=${team.id}`;

            return `
                <div class="team-card fade-in-up">
                    <div class="team-card-header">
                        <div class="team-card-title">
                            <span class="team-number-tag">T${String(team.teamNumber).padStart(2, '0')}</span>
                            <div>
                                <h2>${team.name}</h2>
                                <div style="font-size: 0.82rem; color: var(--limited-gold); font-weight: 700; margin-top: 2px;">
                                    👥 Players (${(team.players || []).length}/3): ${team.players && team.players.length > 0 ? team.players.join(', ') : 'Unassigned'}
                                </div>
                            </div>
                        </div>
                        <a href="${teamUrl}" class="btn btn-secondary btn-sm">Manage Roster →</a>
                    </div>

                    <div class="team-card-section-label">Limited Umas (4 Slots)</div>
                    <div class="team-umas-row">
                        ${limitedSlots.map(slot => {
                            const uma = umasMap.get(slot.umaId);
                            return `
                                <div class="uma-micro-card limited" title="${uma ? uma.name : 'Empty'}">
                                    <div class="uma-avatar-frame">
                                        ${renderUmaAvatarSVG(uma)}
                                    </div>
                                    <div class="uma-micro-name">${uma ? uma.name : 'Empty'}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <div class="team-card-section-label">Free Umas (2 Slots)</div>
                    <div class="team-umas-row">
                        ${freeSlots.map(slot => {
                            const uma = umasMap.get(slot.umaId);
                            return `
                                <div class="uma-micro-card free" title="${uma ? uma.name : 'Empty'}">
                                    <div class="uma-avatar-frame">
                                        ${renderUmaAvatarSVG(uma)}
                                    </div>
                                    <div class="uma-micro-name">${uma ? uma.name : 'Empty'}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    function renderSingleTeamRoster(team, slots, umas, tournamentStatus, refreshCallback) {
        const titleEl = document.getElementById('team-title');
        const badgeEl = document.getElementById('team-status-badge');
        const gridEl = document.getElementById('team-roster-grid');

        if (titleEl) {
            titleEl.innerHTML = `
                ${team.name} 
                <span style="font-size: 0.95rem; color: var(--limited-gold); margin-left: 12px; font-weight: 700;">
                    👥 Squad: ${team.players && team.players.length > 0 ? team.players.join(' • ') : '(No Players Assigned)'}
                </span>
            `;
        }
        if (badgeEl) {
            badgeEl.innerText = `STATUS: ${tournamentStatus}`;
            badgeEl.className = `badge ${tournamentStatus === 'ACTIVE' ? 'badge-status active' : 'badge-status setup'}`;
        }

        if (!gridEl) return;

        const umasMap = new Map((umas || ALL_UMAS).map(u => [u.id, u]));

        const teamSlots = slots.filter(s => s.teamId === team.id).sort((a,b) => {
            if (a.slotType !== b.slotType) return a.slotType === 'LIMITED' ? -1 : 1;
            return a.slotIndex - b.slotIndex;
        });

        const isRerollEnabled = tournamentStatus === 'ACTIVE';

        gridEl.innerHTML = teamSlots.map(slot => {
            const uma = umasMap.get(slot.umaId);
            const isLimited = slot.slotType === 'LIMITED';
            const slotTitle = isLimited ? `Limited Slot ${slot.slotIndex + 1}` : `Free Slot ${slot.slotIndex + 1}`;

            return `
                <div class="uma-detail-card ${isLimited ? 'limited' : 'free'} fade-in-up">
                    <span class="badge ${isLimited ? 'badge-limited' : 'badge-free'}" style="position: absolute; top: 12px; right: 12px;">
                        ${slotTitle}
                    </span>

                    <div class="uma-detail-portrait" style="margin-top: 14px;">
                        <div class="uma-detail-portrait-inner">
                            ${renderUmaAvatarSVG(uma)}
                        </div>
                    </div>

                    <div class="uma-detail-name">${uma ? uma.name : 'Empty Slot'}</div>
                    <div class="uma-detail-type">
                        <span style="font-size: 0.82rem; color: var(--text-muted);">
                            ${isLimited ? 'Unique Team Asset' : 'Shared Pool Asset'}
                        </span>
                    </div>

                    <div class="uma-detail-action">
                        <button 
                            class="btn ${isLimited ? 'btn-gold' : 'btn-primary'} btn-sm btn-reroll-slot" 
                            style="width: 100%;"
                            data-slot-id="${slot.id}"
                            data-slot-type="${slot.slotType}"
                            ${!isRerollEnabled ? 'disabled title="Reroll is available when tournament is ACTIVE"' : ''}
                        >
                            🎲 REROLL
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        document.querySelectorAll('.btn-reroll-slot').forEach(btn => {
            btn.onclick = () => {
                const slotId = btn.dataset.slotId;
                const slotType = btn.dataset.slotType;
                const slot = teamSlots.find(s => s.id === slotId);
                const currentUma = umasMap.get(slot ? slot.umaId : null);

                openRerollConfirmation({
                    slotId,
                    slotType,
                    currentUma,
                    teamName: team.name,
                    onComplete: () => {
                        if (refreshCallback) refreshCallback();
                    }
                });
            };
        });
    }

    function renderInitialDrawUI(tournament, teams, slots, umas, refreshCallback) {
        const container = document.getElementById('draw-control-container');
        if (!container) return;

        const isLocked = tournament.status === 'ACTIVE' || tournament.status === 'COMPLETED';

        container.innerHTML = `
            <div style="background: var(--bg-surface); padding: 24px; border-radius: var(--radius-lg); border: var(--glass-border); margin-bottom: 32px;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 20px;">
                    <div>
                        <h2 style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 800;">INITIAL POOL DRAW CONTROL</h2>
                        <p style="color: var(--text-muted); font-size: 0.9rem;">
                            Distribute 4 Limited + 2 Free Umas per team. Execute Random Draw, Manual Assignment, or Lock Pools.
                        </p>
                    </div>

                    <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
                        <span class="badge ${isLocked ? 'badge-status active' : 'badge-status setup'}">
                            STATUS: ${tournament.status}
                        </span>

                        ${!isLocked ? `
                            <button id="btn-random-draw" class="btn btn-gold">
                                ⚡ RANDOM DRAW
                            </button>
                            <button id="btn-reset-draw" class="btn btn-danger btn-sm">
                                ↺ RESET INITIAL DRAW
                            </button>
                            <button id="btn-lock-pools" class="btn btn-primary" style="background: var(--accent-green); color: #000;">
                                🔒 LOCK INITIAL POOLS
                            </button>
                        ` : `
                            <button class="btn btn-secondary btn-sm" disabled>🔒 POOLS LOCKED</button>
                        `}
                    </div>
                </div>

                <div style="margin-top: 24px;">
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
                        MANUAL ROSTER ASSIGNMENTS
                    </h3>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 20px;">
                        ${teams.map(team => renderTeamManualSlotForm(team, slots, umas, isLocked)).join('')}
                    </div>
                </div>
            </div>
        `;

        const randomBtn = document.getElementById('btn-random-draw');
        if (randomBtn) {
            randomBtn.onclick = async () => {
                if (confirm("Execute random initial draw for all teams?\n\nThis will randomly assign 4 unique Limited + 2 Free Umas per team.")) {
                    randomBtn.disabled = true;
                    randomBtn.innerText = "Drawing...";
                    try {
                        await executeRandomInitialDraw();
                        if (refreshCallback) refreshCallback();
                    } catch (err) {
                        alert("Random Draw Error: " + err.message);
                        if (refreshCallback) refreshCallback();
                    }
                }
            };
        }

        const resetDrawBtn = document.getElementById('btn-reset-draw');
        if (resetDrawBtn) {
            resetDrawBtn.onclick = async () => {
                if (confirm("RESET INITIAL DRAW?\n\nThis will clear all current initial slot assignments.")) {
                    resetDrawBtn.disabled = true;
                    try {
                        await resetInitialDraw();
                        if (refreshCallback) refreshCallback();
                    } catch (err) {
                        alert("Reset failed: " + err.message);
                        if (refreshCallback) refreshCallback();
                    }
                }
            };
        }

        const lockBtn = document.getElementById('btn-lock-pools');
        if (lockBtn) {
            lockBtn.onclick = async () => {
                if (confirm("LOCK INITIAL POOLS?\n\nAfter locking the initial pools, the normal reroll phase will begin.")) {
                    lockBtn.disabled = true;
                    try {
                        await lockInitialPools();
                        if (refreshCallback) refreshCallback();
                    } catch (err) {
                        alert("Lock failed: " + err.message);
                        if (refreshCallback) refreshCallback();
                    }
                }
            };
        }

        document.querySelectorAll('.manual-uma-select').forEach(select => {
            select.onchange = async () => {
                const slotId = select.dataset.slotId;
                const umaId = select.value;
                try {
                    await manualAssignSlot(slotId, umaId);
                    if (refreshCallback) refreshCallback();
                } catch (err) {
                    alert(err.message || "Assignment failed");
                    if (refreshCallback) refreshCallback();
                }
            };
        });
    }

    function renderTeamManualSlotForm(team, slots, umas, isLocked) {
        const teamSlots = slots.filter(s => s.teamId === team.id);
        const limSlots = teamSlots.filter(s => s.slotType === 'LIMITED').sort((a,b) => a.slotIndex - b.slotIndex);
        const freeSlots = teamSlots.filter(s => s.slotType === 'FREE').sort((a,b) => a.slotIndex - b.slotIndex);

        const limitedUmas = umas.filter(u => u.type === 'LIMITED' && u.active);
        const freeUmas = umas.filter(u => u.type === 'FREE' && u.active);

        const assignedLimitedIds = slots
            .filter(s => s.slotType === 'LIMITED' && s.umaId)
            .map(s => s.umaId);

        return `
            <div style="background: var(--bg-surface-elevated); border-radius: var(--radius-md); padding: 16px; border: var(--glass-border);">
                <div style="font-weight: 700; font-size: 1rem; color: var(--primary-cyan); margin-bottom: 10px;">
                    ${team.name}
                </div>

                <div style="font-size: 0.78rem; font-weight: 700; color: var(--limited-gold); margin-bottom: 4px;">LIMITED (UNIQUE)</div>
                ${limSlots.map((slot, idx) => {
                    const availableForThisSlot = limitedUmas.filter(u => !assignedLimitedIds.includes(u.id) || u.id === slot.umaId);
                    return `
                        <div style="margin-bottom: 8px;">
                            <select 
                                class="form-control manual-uma-select" 
                                data-slot-id="${slot.id}"
                                ${isLocked ? 'disabled' : ''}
                                style="font-size: 0.85rem; padding: 6px 10px;"
                            >
                                <option value="">-- Slot ${idx + 1}: Select Limited --</option>
                                ${availableForThisSlot.map(u => `
                                    <option value="${u.id}" ${u.id === slot.umaId ? 'selected' : ''}>
                                        ${u.name}
                                    </option>
                                `).join('')}
                            </select>
                        </div>
                    `;
                }).join('')}

                <div style="font-size: 0.78rem; font-weight: 700; color: var(--primary-cyan); margin: 10px 0 4px 0;">FREE (DUPLICATES ALLOWED)</div>
                ${freeSlots.map((slot, idx) => {
                    return `
                        <div style="margin-bottom: 8px;">
                            <select 
                                class="form-control manual-uma-select" 
                                data-slot-id="${slot.id}"
                                ${isLocked ? 'disabled' : ''}
                                style="font-size: 0.85rem; padding: 6px 10px;"
                            >
                                <option value="">-- Slot ${idx + 1}: Select Free --</option>
                                ${freeUmas.map(u => `
                                    <option value="${u.id}" ${u.id === slot.umaId ? 'selected' : ''}>
                                        ${u.name}
                                    </option>
                                `).join('')}
                            </select>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    async function renderHistoryTimeline(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const events = await getEventHistory();
        if (!events || events.length === 0) {
            container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px; background: var(--bg-surface); border-radius: var(--radius-md);">No tournament activity recorded yet.</div>`;
            return;
        }

        container.innerHTML = `
            <div class="timeline-list">
                ${events.map(event => {
                    let icon = '📋';
                    if (event.eventType === 'LIMITED_REROLL') icon = '⚡';
                    if (event.eventType === 'FREE_REROLL') icon = '🔄';
                    if (event.eventType === 'INITIAL_DRAW_RANDOM') icon = '🎲';
                    if (event.eventType === 'INITIAL_DRAW_RESET') icon = '↺';
                    if (event.eventType === 'INITIAL_DRAW_LOCKED') icon = '🔒';
                    if (event.eventType === 'TEAM_ADDED') icon = '➕';

                    const meta = event.metadata || {};
                    let title = `Action: ${event.eventType}`;
                    if (event.eventType === 'LIMITED_REROLL') title = `<strong>${meta.team_name || 'Team'}</strong> Limited Reroll`;
                    if (event.eventType === 'FREE_REROLL') title = `<strong>${meta.team_name || 'Team'}</strong> Free Reroll`;
                    if (event.eventType === 'INITIAL_DRAW_RANDOM') title = `<strong>Initial Draw Executed</strong>`;
                    if (event.eventType === 'INITIAL_DRAW_RESET') title = `<strong>Initial Draw Reset</strong>`;
                    if (event.eventType === 'INITIAL_DRAW_LOCKED') title = `<strong>Initial Pools Locked by Administrator</strong>`;
                    if (event.eventType === 'TEAM_ADDED') title = `<strong>${meta.info || 'Team Added'}</strong>`;

                    let desc = meta.info || JSON.stringify(meta);
                    if (event.eventType === 'LIMITED_REROLL' || event.eventType === 'FREE_REROLL') {
                        desc = `<span style="color: #ffb703;">${meta.old_uma || 'Empty'}</span> ➔ <span style="color: #00f0ff; font-weight: 700;">${meta.new_uma}</span>`;
                    }

                    const timeStr = event.timestamp ? new Date(event.timestamp).toLocaleTimeString() : 'Just now';

                    return `
                        <div class="timeline-item">
                            <div class="timeline-icon">${icon}</div>
                            <div class="timeline-content">
                                <div class="timeline-title">${title}</div>
                                <div class="timeline-meta">${desc}</div>
                            </div>
                            <div class="timeline-time">${timeStr}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    function initBackupControls(refreshCallback) {
        const exportBtn = document.getElementById('btn-export-backup');
        const importBtn = document.getElementById('btn-import-backup');
        const fileInput = document.getElementById('input-backup-file');

        if (exportBtn) {
            exportBtn.onclick = async () => {
                try {
                    const json = await exportBackupJSON();
                    const blob = new Blob([json], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const dateStr = new Date().toISOString().split('T')[0];
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `uma-tournament-backup-${dateStr}.json`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                } catch (err) {
                    alert("Export backup failed: " + err.message);
                }
            };
        }

        if (importBtn && fileInput) {
            importBtn.onclick = () => fileInput.click();
            fileInput.onchange = async (e) => {
                const file = e.target.files[0];
                if (!file) return;

                if (!confirm("IMPORT TOURNAMENT BACKUP?\n\nThis action will replace your current local tournament data.")) {
                    fileInput.value = '';
                    return;
                }

                try {
                    const reader = new FileReader();
                    reader.onload = async (event) => {
                        try {
                            await importBackupJSON(event.target.result);
                            alert("Tournament backup imported successfully!");
                            if (refreshCallback) refreshCallback();
                        } catch (err) {
                            alert("Import failed: " + err.message);
                        } finally {
                            fileInput.value = '';
                        }
                    };
                    reader.readAsText(file);
                } catch (err) {
                    alert("Could not read backup file: " + err.message);
                    fileInput.value = '';
                }
            };
        }
    }

    function renderPoolManagementTables(slots, umas, refreshCallback) {
        const container = document.getElementById('pool-management-container');
        if (!container) return;

        const ownedMap = new Map();
        slots.filter(s => s.slotType === 'LIMITED' && s.umaId).forEach(s => {
            ownedMap.set(s.umaId, s.teamId);
        });

        const teamsMap = new Map();
        const teams = document.querySelectorAll('.team-card'); // or from overview

        const limitedCatalog = umas.filter(u => u.type === 'LIMITED').sort((a,b) => a.name.localeCompare(b.name));
        const freeCatalog = umas.filter(u => u.type === 'FREE').sort((a,b) => a.name.localeCompare(b.name));

        container.innerHTML = `
            <div style="background: var(--bg-surface); padding: 24px; border-radius: var(--radius-lg); border: var(--glass-border);">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 20px;">
                    <div>
                        <h2 style="font-family: var(--font-display); font-size: 1.4rem; font-weight: 800; color: var(--primary-cyan);">
                            🎯 POOL CONTROL CENTER & OVERRIDE
                        </h2>
                        <p style="color: var(--text-muted); font-size: 0.88rem;">
                            Manage character pool types, active draw statuses, catalog items, and force-release owned Limited Umas.
                        </p>
                    </div>
                </div>

                <!-- Tabs header -->
                <div style="display: flex; gap: 10px; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">
                    <button id="tab-btn-limited-pool" class="btn btn-gold btn-sm">LIMITED POOL (${limitedCatalog.length})</button>
                    <button id="tab-btn-free-pool" class="btn btn-primary btn-sm" style="background: transparent; color: var(--text-muted);">FREE POOL (${freeCatalog.length})</button>
                </div>

                <!-- LIMITED POOL TABLE -->
                <div id="pool-section-limited">
                    <div style="max-height: 480px; overflow-y: auto;">
                        <table class="pool-table">
                            <thead>
                                <tr>
                                    <th>Character Name</th>
                                    <th>Ownership Status</th>
                                    <th>Draw Status</th>
                                    <th style="text-align: right;">Management Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${limitedCatalog.map(u => {
                                    const isOwned = ownedMap.has(u.id);
                                    const teamId = ownedMap.get(u.id);
                                    const teamNum = teamId ? teamId.replace('team-', '') : '?';
                                    return `
                                        <tr>
                                            <td>
                                                <strong>${u.name}</strong>
                                                <span class="badge badge-limited" style="margin-left: 8px; font-size: 0.68rem;">LIMITED</span>
                                            </td>
                                            <td>
                                                ${isOwned 
                                                    ? `<span style="color: #ff007f; font-weight: 700;">Owned by Team ${String(teamNum).padStart(2, '0')}</span>`
                                                    : `<span style="color: var(--accent-green);">Available in Pool</span>`
                                                }
                                            </td>
                                            <td>
                                                <span class="badge ${u.active !== false ? 'badge-status active' : 'badge-status'}" style="font-size: 0.7rem;">
                                                    ${u.active !== false ? '✅ Active in Draw' : '🚫 Disabled'}
                                                </span>
                                            </td>
                                            <td style="text-align: right; display: flex; gap: 6px; justify-content: flex-end;">
                                                ${isOwned ? `
                                                    <button class="btn btn-danger btn-sm btn-release-uma" data-uma-id="${u.id}" title="Force release back to pool">
                                                        🔓 Release to Pool
                                                    </button>
                                                ` : `
                                                    <button class="btn btn-secondary btn-sm btn-switch-type" data-uma-id="${u.id}" data-target-type="FREE" title="Convert to Free Pool">
                                                        ⇄ Move to Free
                                                    </button>
                                                `}
                                                
                                                <button class="btn btn-secondary btn-sm btn-toggle-active" data-uma-id="${u.id}">
                                                    ${u.active !== false ? 'Disable' : 'Enable'}
                                                </button>

                                                ${!isOwned ? `
                                                    <button class="btn btn-danger btn-sm btn-delete-uma" data-uma-id="${u.id}" title="Delete character">
                                                        🗑️ Delete
                                                    </button>
                                                ` : ''}
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- FREE POOL TABLE -->
                <div id="pool-section-free" style="display: none;">
                    <div style="max-height: 480px; overflow-y: auto;">
                        <table class="pool-table">
                            <thead>
                                <tr>
                                    <th>Character Name</th>
                                    <th>Type</th>
                                    <th>Draw Status</th>
                                    <th style="text-align: right;">Management Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${freeCatalog.map(u => `
                                    <tr>
                                        <td><strong>${u.name}</strong></td>
                                        <td><span class="badge badge-free">FREE</span></td>
                                        <td>
                                            <span class="badge ${u.active !== false ? 'badge-status active' : 'badge-status'}" style="font-size: 0.7rem;">
                                                ${u.active !== false ? '✅ Active in Draw' : '🚫 Disabled'}
                                            </span>
                                        </td>
                                        <td style="text-align: right; display: flex; gap: 6px; justify-content: flex-end;">
                                            <button class="btn btn-secondary btn-sm btn-switch-type" data-uma-id="${u.id}" data-target-type="LIMITED" title="Convert to Limited Pool">
                                                ⇄ Move to Limited
                                            </button>
                                            
                                            <button class="btn btn-secondary btn-sm btn-toggle-active" data-uma-id="${u.id}">
                                                ${u.active !== false ? 'Disable' : 'Enable'}
                                            </button>

                                            <button class="btn btn-danger btn-sm btn-delete-uma" data-uma-id="${u.id}" title="Delete character">
                                                🗑️ Delete
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        // Tab Switching Handlers
        const tabLimited = document.getElementById('tab-btn-limited-pool');
        const tabFree = document.getElementById('tab-btn-free-pool');
        const secLimited = document.getElementById('pool-section-limited');
        const secFree = document.getElementById('pool-section-free');

        if (tabLimited && tabFree) {
            tabLimited.onclick = () => {
                tabLimited.className = "btn btn-gold btn-sm";
                tabFree.className = "btn btn-primary btn-sm";
                tabFree.style.background = "transparent";
                tabFree.style.color = "var(--text-muted)";
                secLimited.style.display = "block";
                secFree.style.display = "none";
            };
            tabFree.onclick = () => {
                tabFree.className = "btn btn-primary btn-sm";
                tabFree.style.background = "var(--primary-cyan)";
                tabFree.style.color = "#000";
                tabLimited.className = "btn btn-gold btn-sm";
                tabLimited.style.background = "transparent";
                tabLimited.style.color = "var(--text-muted)";
                secFree.style.display = "block";
                secLimited.style.display = "none";
            };
        }

        // Action Handlers
        container.querySelectorAll('.btn-release-uma').forEach(btn => {
            btn.onclick = async () => {
                const umaId = btn.dataset.umaId;
                if (confirm("Force-release this character from its current team back to the available Limited pool?")) {
                    try {
                        await forceReleaseLimitedUma(umaId);
                        if (refreshCallback) refreshCallback();
                    } catch (e) { alert("Error: " + e.message); }
                }
            };
        });

        container.querySelectorAll('.btn-toggle-active').forEach(btn => {
            btn.onclick = async () => {
                const umaId = btn.dataset.umaId;
                try {
                    await toggleUmaActiveStatus(umaId);
                    if (refreshCallback) refreshCallback();
                } catch (e) { alert("Error: " + e.message); }
            };
        });

        container.querySelectorAll('.btn-switch-type').forEach(btn => {
            btn.onclick = async () => {
                const umaId = btn.dataset.umaId;
                const targetType = btn.dataset.targetType;
                try {
                    await switchUmaType(umaId, targetType);
                    if (refreshCallback) refreshCallback();
                } catch (e) { alert("Error: " + e.message); }
            };
        });

        container.querySelectorAll('.btn-delete-uma').forEach(btn => {
            btn.onclick = async () => {
                const umaId = btn.dataset.umaId;
                if (confirm("Permanently delete this character from the catalog?")) {
                    try {
                        await deleteUmaFromCatalog(umaId);
                        if (refreshCallback) refreshCallback();
                    } catch (e) { alert("Error: " + e.message); }
                }
            };
        });
    }

    // --------------------------------------------------------
    // 6.5. RANDOM PLAYER & TEAM PICKER CONTROLLER
    // --------------------------------------------------------
    function initRandomPickerControls(teams, slots, umas) {
        const btnPickPlayer = document.getElementById('btn-pick-random-player');
        const btnPickMatch = document.getElementById('btn-pick-random-match');
        const btnShuffleOrder = document.getElementById('btn-pick-shuffle-order');
        const outputContainer = document.getElementById('random-picker-output');

        if (btnPickPlayer) {
            btnPickPlayer.onclick = () => showRandomPlayerModal(teams, slots, umas);
        }
        if (btnPickMatch) {
            btnPickMatch.onclick = () => showRandomMatchModal(teams, slots, umas);
        }
        if (btnShuffleOrder) {
            btnShuffleOrder.onclick = () => renderShuffledTurnOrder(teams, outputContainer);
        }
    }

    function showRandomPlayerModal(teams, slots, umas) {
        if (!teams || teams.length === 0) {
            alert("No teams available to pick!");
            return;
        }

        let backdrop = document.getElementById('reroll-modal-backdrop');
        if (!backdrop) {
            initRerollModal();
            backdrop = document.getElementById('reroll-modal-backdrop');
        }

        const titleEl = document.getElementById('modal-title');
        const badgeEl = document.getElementById('modal-type-badge');
        const bodyEl = document.getElementById('modal-body');
        const actionsEl = document.getElementById('modal-actions');

        titleEl.innerText = "RANDOM PLAYER PICKER";
        badgeEl.className = "badge badge-limited";
        badgeEl.innerText = "DRAFT PICK";

        actionsEl.style.display = 'none';

        bodyEl.innerHTML = `
            <div class="reroll-stage">
                <p style="font-family: var(--font-display); font-weight: 800; color: var(--primary-cyan); letter-spacing: 2px; margin-bottom: 12px;" class="pulse-glow">
                    SELECTING RANDOM PLAYER...
                </p>
                <div class="reroll-slot-frame gold" style="width: 130px; height: 130px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto;">
                    <div style="font-size: 3rem; font-weight: 900; color: var(--primary-cyan);" class="anim-shuffle">
                        🎲
                    </div>
                </div>
                <div id="shuffle-player-name" class="reroll-uma-title" style="font-size: 1.4rem; color: var(--limited-gold); margin-top: 16px;">
                    Selecting...
                </div>
            </div>
        `;

        backdrop.classList.add('open');

        let counter = 0;
        const interval = setInterval(() => {
            const randomTeam = teams[Math.floor(Math.random() * teams.length)];
            const nameEl = document.getElementById('shuffle-player-name');
            if (nameEl) nameEl.innerText = randomTeam.name;
            counter++;
        }, 75);

        setTimeout(() => {
            clearInterval(interval);
            const winnerTeam = teams[Math.floor(Math.random() * teams.length)];
            const teamSlots = slots.filter(s => s.teamId === winnerTeam.id && s.umaId);
            const umasMap = new Map((umas || ALL_UMAS).map(u => [u.id, u]));

            bodyEl.innerHTML = `
                <div class="reroll-stage">
                    <p style="font-family: var(--font-display); font-weight: 900; color: var(--limited-gold); letter-spacing: 2px; margin-bottom: 8px;" class="anim-reveal">
                        ✨ SELECTED PLAYER / TEAM ✨
                    </p>
                    <div style="background: rgba(255, 183, 3, 0.1); border: 2px solid var(--limited-gold); border-radius: var(--radius-lg); padding: 20px; width: 100%; max-width: 380px; margin: 12px auto;" class="anim-reveal">
                        <span class="team-number-tag" style="font-size: 1.1rem; padding: 4px 12px;">TEAM #${String(winnerTeam.teamNumber).padStart(2, '0')}</span>
                        <h2 style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; color: #ffffff; margin: 12px 0 16px 0;">
                            ${winnerTeam.name}
                        </h2>
                        
                        <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Assigned Roster (${teamSlots.length} Umas)</div>
                        <div style="display: flex; gap: 6px; justify-content: center; flex-wrap: wrap;">
                            ${teamSlots.map(s => {
                                const u = umasMap.get(s.umaId);
                                return u ? `<span class="badge ${s.slotType === 'LIMITED' ? 'badge-limited' : 'badge-free'}" style="font-size: 0.72rem;">${u.name}</span>` : '';
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;

            actionsEl.style.display = 'flex';
            actionsEl.innerHTML = `
                <button class="btn btn-gold" id="btn-done-player-pick" style="width: 100%;">DONE</button>
            `;
            document.getElementById('btn-done-player-pick').onclick = () => {
                backdrop.classList.remove('open');
            };
        }, 1400);
    }

    function showRandomMatchModal(teams, slots, umas) {
        if (!teams || teams.length < 2) {
            alert("Need at least 2 teams to pick a match!");
            return;
        }

        let backdrop = document.getElementById('reroll-modal-backdrop');
        if (!backdrop) {
            initRerollModal();
            backdrop = document.getElementById('reroll-modal-backdrop');
        }

        const titleEl = document.getElementById('modal-title');
        const badgeEl = document.getElementById('modal-type-badge');
        const bodyEl = document.getElementById('modal-body');
        const actionsEl = document.getElementById('modal-actions');

        titleEl.innerText = "VERSUS MATCH DRAW";
        badgeEl.className = "badge badge-free";
        badgeEl.innerText = "MATCHUP";

        actionsEl.style.display = 'none';

        bodyEl.innerHTML = `
            <div class="reroll-stage">
                <p style="font-family: var(--font-display); font-weight: 800; color: var(--primary-cyan); letter-spacing: 2px; margin-bottom: 12px;" class="pulse-glow">
                    DRAWING MATCH PAIR...
                </p>
                <div style="display: flex; gap: 16px; align-items: center; justify-content: center; margin: 16px 0;">
                    <div id="shuffle-team-a" class="reroll-uma-title" style="font-size: 1.2rem; color: var(--primary-cyan);">Team A</div>
                    <span style="font-weight: 900; font-size: 1.6rem; color: #ff007f;">VS</span>
                    <div id="shuffle-team-b" class="reroll-uma-title" style="font-size: 1.2rem; color: var(--limited-gold);">Team B</div>
                </div>
            </div>
        `;

        backdrop.classList.add('open');

        let counter = 0;
        const interval = setInterval(() => {
            const tA = teams[Math.floor(Math.random() * teams.length)];
            let tB = teams[Math.floor(Math.random() * teams.length)];
            while (tB.id === tA.id) tB = teams[Math.floor(Math.random() * teams.length)];

            const elA = document.getElementById('shuffle-team-a');
            const elB = document.getElementById('shuffle-team-b');
            if (elA && elB) {
                elA.innerText = tA.name;
                elB.innerText = tB.name;
            }
            counter++;
        }, 75);

        setTimeout(() => {
            clearInterval(interval);
            const idxA = Math.floor(Math.random() * teams.length);
            let idxB = Math.floor(Math.random() * teams.length);
            while (idxB === idxA) idxB = Math.floor(Math.random() * teams.length);

            const teamA = teams[idxA];
            const teamB = teams[idxB];

            bodyEl.innerHTML = `
                <div class="reroll-stage">
                    <p style="font-family: var(--font-display); font-weight: 900; color: var(--primary-cyan); letter-spacing: 2px; margin-bottom: 16px;" class="anim-reveal">
                        ⚔️ MATCH PAIR DRAWN ⚔️
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center; width: 100%; max-width: 440px;" class="anim-reveal">
                        <div style="background: rgba(0, 240, 255, 0.1); border: 2px solid var(--primary-cyan); border-radius: var(--radius-lg); padding: 16px; text-align: center;">
                            <span class="team-number-tag" style="font-size: 0.75rem;">T${String(teamA.teamNumber).padStart(2, '0')}</span>
                            <h3 style="font-size: 1.1rem; font-weight: 800; color: #fff; margin-top: 8px;">${teamA.name}</h3>
                        </div>

                        <div style="font-family: var(--font-display); font-weight: 900; font-size: 1.6rem; color: #ff007f;">VS</div>

                        <div style="background: rgba(255, 183, 3, 0.1); border: 2px solid var(--limited-gold); border-radius: var(--radius-lg); padding: 16px; text-align: center;">
                            <span class="team-number-tag" style="font-size: 0.75rem;">T${String(teamB.teamNumber).padStart(2, '0')}</span>
                            <h3 style="font-size: 1.1rem; font-weight: 800; color: #fff; margin-top: 8px;">${teamB.name}</h3>
                        </div>
                    </div>
                </div>
            `;

            actionsEl.style.display = 'flex';
            actionsEl.innerHTML = `
                <button class="btn btn-primary" id="btn-done-match-pick" style="width: 100%;">DONE</button>
            `;
            document.getElementById('btn-done-match-pick').onclick = () => {
                backdrop.classList.remove('open');
            };
        }, 1400);
    }

    function renderShuffledTurnOrder(teams, outputContainer) {
        if (!teams || teams.length === 0 || !outputContainer) return;

        const shuffled = [...teams];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        outputContainer.style.display = "block";
        outputContainer.innerHTML = `
            <div style="background: rgba(10, 15, 29, 0.7); border: 1px solid var(--border-color); padding: 20px; border-radius: var(--radius-lg);" class="fade-in-up">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                    <h4 style="font-family: var(--font-display); font-size: 1.1rem; font-weight: 800; color: var(--limited-gold);">
                        🔀 RANDOM TURN ORDER (KURA SIRALAMASI)
                    </h4>
                    <button class="btn btn-secondary btn-sm" onclick="document.getElementById('random-picker-output').style.display='none'">Close</button>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px;">
                    ${shuffled.map((t, idx) => `
                        <div style="display: flex; align-items: center; gap: 12px; background: var(--bg-surface); padding: 10px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                            <span style="font-family: var(--font-display); font-weight: 900; font-size: 1.1rem; color: ${idx === 0 ? '#ffb703' : idx === 1 ? '#00f0ff' : 'var(--text-muted)'}; min-width: 28px;">
                                #${idx + 1}
                            </span>
                            <div>
                                <strong style="color: var(--text-main); font-size: 0.92rem;">${t.name}</strong>
                                <div style="font-size: 0.72rem; color: var(--text-muted);">Team ${t.teamNumber}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    function renderPlayerManagementTable(teams, players, refreshCallback) {
        const container = document.getElementById('player-management-container');
        if (!container) return;

        if (!players || players.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; color: var(--text-muted); padding: 30px; background: rgba(10, 15, 29, 0.5); border-radius: var(--radius-md);">
                    No player names registered yet. Use the forms above to add single or bulk player names!
                </div>
            `;
            return;
        }

        const teamMap = new Map((teams || []).map(t => [t.id, t]));

        container.innerHTML = `
            <div style="max-height: 360px; overflow-y: auto;">
                <table class="pool-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Player / Trainer Name</th>
                            <th>Assign Team</th>
                            <th style="text-align: right;">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${players.map((p, idx) => {
                            return `
                                <tr>
                                    <td><strong>#${idx + 1}</strong></td>
                                    <td>
                                        <strong style="color: var(--primary-cyan); font-size: 0.98rem;">${p.name}</strong>
                                    </td>
                                    <td>
                                        <select class="form-control select-assign-player" data-player-id="${p.id}" style="padding: 4px 8px; font-size: 0.82rem; display: inline-block; width: 100%; max-width: 220px; font-weight: 700;">
                                            <option value="">-- Unassigned --</option>
                                            ${teams.map(t => `<option value="${t.id}" ${p.assignedTeamId === t.id ? 'selected' : ''}>T${String(t.teamNumber).padStart(2, '0')} — ${t.name}</option>`).join('')}
                                        </select>
                                    </td>
                                    <td style="text-align: right;">
                                        <button class="btn btn-danger btn-sm btn-delete-player" data-player-id="${p.id}" title="Delete player">
                                            🗑️ Delete
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;

        container.querySelectorAll('.select-assign-player').forEach(select => {
            select.onchange = async () => {
                const playerId = select.dataset.playerId;
                const teamId = select.value;
                try {
                    await assignPlayerToTeam(playerId, teamId);
                    if (refreshCallback) refreshCallback();
                } catch (e) { alert("Error: " + e.message); }
            };
        });

        container.querySelectorAll('.btn-delete-player').forEach(btn => {
            btn.onclick = async () => {
                const playerId = btn.dataset.playerId;
                if (confirm("Delete this player from database?")) {
                    try {
                        await deletePlayer(playerId);
                        if (refreshCallback) refreshCallback();
                    } catch (e) { alert("Error: " + e.message); }
                }
            };
        });
    }

    function initPlayerControls(teams, players, refreshCallback) {
        const singleForm = document.getElementById('form-add-player');
        const bulkForm = document.getElementById('form-bulk-add-players');
        const manualForm = document.getElementById('form-manual-assign-squad');
        const teamSelect = document.getElementById('manual-squad-team-select');
        const btnRandomize = document.getElementById('btn-randomly-assign-players');
        const btnClear = document.getElementById('btn-clear-players');

        if (teamSelect && teams && teams.length > 0) {
            teamSelect.innerHTML = teams.map(t => `<option value="${t.id}">${t.name}</option>`).join('');

            const autoFillPlayers = () => {
                const selectedTeam = teams.find(t => t.id === teamSelect.value);
                const currentSquad = (selectedTeam && selectedTeam.players) ? selectedTeam.players : [];
                const el1 = document.getElementById('manual-player-1');
                const el2 = document.getElementById('manual-player-2');
                const el3 = document.getElementById('manual-player-3');
                if (el1) el1.value = currentSquad[0] || '';
                if (el2) el2.value = currentSquad[1] || '';
                if (el3) el3.value = currentSquad[2] || '';
            };

            teamSelect.onchange = autoFillPlayers;
            autoFillPlayers();
        }

        if (manualForm) {
            manualForm.onsubmit = async (e) => {
                e.preventDefault();
                const teamId = teamSelect ? teamSelect.value : null;
                const p1 = document.getElementById('manual-player-1').value.trim();
                const p2 = document.getElementById('manual-player-2').value.trim();
                const p3 = document.getElementById('manual-player-3').value.trim();

                try {
                    const res = await assignManualTeamSquad(teamId, [p1, p2, p3]);
                    alert(`✅ Saved squad players for ${res.team.name}: ${res.players.join(', ')}!`);
                    if (refreshCallback) refreshCallback();
                } catch (err) {
                    alert("Error: " + err.message);
                }
            };
        }

        if (singleForm) {
            singleForm.onsubmit = async (e) => {
                e.preventDefault();
                const nameInput = document.getElementById('player-add-name');
                const val = nameInput.value.trim();
                if (!val) return;
                try {
                    await addPlayer(val);
                    nameInput.value = '';
                    alert(`✅ Added player "${val}" to database!`);
                    if (refreshCallback) refreshCallback();
                } catch (err) { alert("Error: " + err.message); }
            };
        }

        if (bulkForm) {
            bulkForm.onsubmit = async (e) => {
                e.preventDefault();
                const input = document.getElementById('players-bulk-input');
                const text = input.value.trim();
                if (!text) return;
                const names = text.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
                if (names.length === 0) return;

                try {
                    const added = await addBulkPlayers(names);
                    input.value = '';
                    alert(`✅ Successfully added ${added.length} players to database!`);
                    if (refreshCallback) refreshCallback();
                } catch (err) { alert("Error: " + err.message); }
            };
        }

        if (btnRandomize) {
            btnRandomize.onclick = async () => {
                try {
                    const res = await randomlyAssignPlayersToTeams();
                    alert(`✨ Successfully assigned 3 players to each team! (${res.totalAssigned} players assigned in total)`);
                    if (refreshCallback) refreshCallback();
                } catch (err) {
                    alert("Error: " + err.message);
                }
            };
        }

        if (btnClear) {
            btnClear.onclick = async () => {
                if (confirm("Clear all player team assignments?")) {
                    try {
                        await clearPlayerAssignments();
                        if (refreshCallback) refreshCallback();
                    } catch (e) { alert("Error: " + e.message); }
                }
            };
        }
    }

    // --------------------------------------------------------
    // 7. APP ROUTER & BOOTSTRAP
    // --------------------------------------------------------
    async function refreshCurrentPage() {
        const data = await fetchTournamentOverview();
        const path = window.location.pathname;

        if (path.includes('team.html')) {
            initSingleTeamPage(data);
        } else if (path.includes('admin.html')) {
            initAdminPage(data);
        } else if (path.includes('history.html')) {
            initHistoryPage();
        } else {
            initTournamentOverviewPage(data);
        }
    }

    function highlightActiveNavLink() {
        const path = window.location.pathname;
        document.querySelectorAll('.nav-item').forEach(item => {
            const href = item.getAttribute('href');
            if (href && path.includes(href.replace('pages/', '').replace('../', ''))) {
                item.classList.add('active');
            }
        });
    }

    function initTournamentOverviewPage(data) {
        const { tournament, teams, slots, umas } = data;
        const statusBadge = document.getElementById('tournament-status-pill');
        if (statusBadge) {
            statusBadge.innerText = `STATUS: ${tournament.status}`;
            statusBadge.className = `badge ${tournament.status === 'ACTIVE' ? 'badge-status active' : 'badge-status setup'}`;
        }
        renderTeamsOverviewGrid(teams, slots, umas, 'overview-teams-grid');
    }

    function initSingleTeamPage(data) {
        const { tournament, teams, slots, umas } = data;
        const urlParams = new URLSearchParams(window.location.search);
        let teamId = urlParams.get('id');

        if (!teamId && teams.length > 0) teamId = teams[0].id;
        const team = teams.find(t => t.id === teamId) || teams[0];
        if (!team) return;

        const selector = document.getElementById('team-select-dropdown');
        if (selector) {
            selector.innerHTML = teams.map(t => `<option value="${t.id}" ${t.id === team.id ? 'selected' : ''}>${t.name}</option>`).join('');
            selector.onchange = () => {
                window.location.href = `team.html?id=${selector.value}`;
            };
        }
        renderSingleTeamRoster(team, slots, umas, tournament.status, () => refreshCurrentPage());
    }

    function initAdminPage(data) {
        const { tournament, teams, slots, umas, players } = data;
        const limitedCatalog = umas.filter(u => u.type === 'LIMITED');
        const freeCatalog = umas.filter(u => u.type === 'FREE');

        const ownedLimitedIds = slots.filter(s => s.slotType === 'LIMITED' && s.umaId).map(s => s.umaId);
        const availableLimitedCount = limitedCatalog.filter(u => !ownedLimitedIds.includes(u.id)).length;

        const elTotalTeams = document.getElementById('stat-teams');
        const elLimTotal = document.getElementById('stat-lim-total');
        const elLimAvail = document.getElementById('stat-lim-avail');
        const elLimOwned = document.getElementById('stat-lim-owned');
        const elFreeTotal = document.getElementById('stat-free-total');
        const elStatus = document.getElementById('stat-status');

        if (elTotalTeams) elTotalTeams.innerText = teams.length;
        if (elLimTotal) elLimTotal.innerText = limitedCatalog.length;
        if (elLimAvail) elLimAvail.innerText = availableLimitedCount;
        if (elLimOwned) elLimOwned.innerText = new Set(ownedLimitedIds).size;
        if (elFreeTotal) elFreeTotal.innerText = freeCatalog.length;
        if (elStatus) elStatus.innerText = tournament.status;

        renderInitialDrawUI(tournament, teams, slots, umas, () => refreshCurrentPage());
        renderPoolManagementTables(slots, umas, () => refreshCurrentPage());
        initBackupControls(() => refreshCurrentPage());
        initRandomPickerControls(teams, slots, umas);
        renderPlayerManagementTable(teams, players, () => refreshCurrentPage());
        initPlayerControls(teams, players, () => refreshCurrentPage());

        const modeSelect = document.getElementById('setting-reroll-mode');
        const limitInput = document.getElementById('setting-reroll-limit');
        const saveSettingsBtn = document.getElementById('btn-save-settings');

        if (modeSelect) modeSelect.value = tournament.rerollMode || 'UNLIMITED';
        if (limitInput) limitInput.value = tournament.rerollLimit || '';

        if (saveSettingsBtn) {
            saveSettingsBtn.onclick = async () => {
                await updateTournamentSettings(modeSelect.value, limitInput.value);
                alert("Settings updated!");
                refreshCurrentPage();
            };
        }

        const resetBtn = document.getElementById('btn-reset-demo') || document.getElementById('btn-master-reset-db');
        if (resetBtn) {
            resetBtn.onclick = async () => {
                if (confirm("RESET TOURNAMENT?\n\nThis will permanently clear local tournament IndexedDB data.\nMake sure you exported a backup first!")) {
                    await resetTournamentData();
                    alert("Tournament database reset to defaults.");
                    refreshCurrentPage();
                }
            };
        }

        const btnExcelSeed = document.getElementById('btn-load-excel-seed');
        if (btnExcelSeed) {
            btnExcelSeed.onclick = async () => {
                if (confirm("LOAD EXCEL SEED DATA?\n\nThis will load the official Excel initial teams, players, and assigned Umas into the database.")) {
                    try {
                        await loadOfficialExcelSeedData();
                        alert("✅ Loaded official Excel seed data!");
                        refreshCurrentPage();
                    } catch (err) { alert("Error loading seed data: " + err.message); }
                }
            };
        }

        const btnBulkPlayers = document.getElementById('btn-bulk-clear-players');
        if (btnBulkPlayers) {
            btnBulkPlayers.onclick = async () => {
                if (confirm("BULK CLEAR PLAYERS?\n\nThis will permanently delete all registered player names and clear team assignments.")) {
                    await bulkClearPlayers();
                    alert("Player database cleared!");
                    refreshCurrentPage();
                }
            };
        }

        const btnBulkRosters = document.getElementById('btn-bulk-clear-rosters');
        if (btnBulkRosters) {
            btnBulkRosters.onclick = async () => {
                if (confirm("BULK CLEAR ROSTERS?\n\nThis will remove all assigned Umas from all team slots back to the available pool.")) {
                    await bulkClearRosters();
                    alert("Team rosters cleared and reset to SETUP status!");
                    refreshCurrentPage();
                }
            };
        }

        const btnBulkHistory = document.getElementById('btn-bulk-clear-history');
        if (btnBulkHistory) {
            btnBulkHistory.onclick = async () => {
                if (confirm("BULK CLEAR HISTORY LOGS?\n\nThis will clear all tournament event timeline logs and reroll audit events.")) {
                    await bulkClearHistory();
                    alert("Activity logs cleared!");
                    refreshCurrentPage();
                }
            };
        }

        const btnAddTeam = document.getElementById('btn-admin-add-team');
        if (btnAddTeam) {
            btnAddTeam.onclick = async () => {
                try {
                    const res = await createNewTeam();
                    alert(`✅ Added new team: ${res.team.name}!`);
                    refreshCurrentPage();
                } catch (err) { alert("Error adding team: " + err.message); }
            };
        }

        const btnRemoveLastTeam = document.getElementById('btn-admin-remove-last-team');
        if (btnRemoveLastTeam) {
            btnRemoveLastTeam.onclick = async () => {
                if (confirm("REMOVE LAST TEAM?\n\nThis will remove the last team and release its assigned Umas back to the available pool.")) {
                    try {
                        const res = await removeLastTeam();
                        alert(`🗑️ Removed team: ${res.deletedTeam.name}`);
                        refreshCurrentPage();
                    } catch (err) { alert("Error removing team: " + err.message); }
                }
            };
        }

        const addUmaForm = document.getElementById('form-add-uma');
        if (addUmaForm) {
            addUmaForm.onsubmit = async (e) => {
                e.preventDefault();
                const name = document.getElementById('uma-add-name').value.trim();
                const type = document.getElementById('uma-add-type').value;
                const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                if (!name) return;
                try {
                    await saveUmaToCatalog({ name, slug, type, active: true });
                    alert(`Added ${name} to ${type} Pool!`);
                    addUmaForm.reset();
                    refreshCurrentPage();
                } catch (err) {
                    alert("Error adding Uma: " + err.message);
                }
            };
        }
    }

    function initHistoryPage() {
        renderHistoryTimeline('history-timeline-container');
    }

    // MAIN INITIALIZATION ON DOM READY
    document.addEventListener('DOMContentLoaded', async () => {
        try {
            await initDatabaseService();
            updateNavbarAuthUI();
            highlightActiveNavLink();
            await refreshCurrentPage();
        } catch (e) {
            console.error("Initialization Error:", e);
        }
    });

})();
