// ========================================================
// UMA MUSUME TOURNAMENT — LOCAL DATABASE SERVICE LAYER
// ========================================================

import { 
    openDatabase, 
    getAllFromStore, 
    getFromStore, 
    putToStore, 
    bulkPutToStore, 
    clearStore 
} from './database.js';

import { LIMITED_UMAS, FREE_UMAS } from '../umas.js';

export const DEFAULT_TOURNAMENT_ID = "00000000-0000-0000-0000-000000000001";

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

export async function loadOfficialExcelSeedData() {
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

// Initialize Database & Seed Default Data if empty
export async function initDatabaseService() {
    await openDatabase();
    
    // Ensure catalog of Umas is populated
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
                        slotsStore.put(s);
                    }
                });
            };
            invalidUmas.forEach(u => umasStore.delete(u.id));
        }

        // 2. Update type & name for existing Umas (e.g. convert 17 Umas from LIMITED to FREE)
        existingUmas.forEach(existing => {
            const official = officialMap.get(existing.slug);
            if (official && (existing.type !== official.type || existing.name !== official.name)) {
                existing.type = official.type;
                existing.name = official.name;
                existing.updatedAt = new Date().toISOString();
                umasStore.put(existing);
            }
        });

        // 3. Populate missing official Umas
        const currentSlugs = new Set(existingUmas.map(u => u.slug));
        ALL_UMAS.forEach(official => {
            if (!currentSlugs.has(official.slug)) {
                umasStore.put({
                    ...official,
                    active: true,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                });
            }
        });
    }

    return tournament;
}

// --------------------------------------------------------
// READ QUERIES
// --------------------------------------------------------

export async function fetchTournamentOverview() {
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

export async function createNewTeam() {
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

export async function removeLastTeam() {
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

export async function getEventHistory() {
    await openDatabase();
    const events = await getAllFromStore('tournamentEvents');
    return events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// --------------------------------------------------------
// GAME LOGIC & MUTATIONS
// --------------------------------------------------------

// Atomic Limited Reroll Logic
export async function rerollLimitedSlot(slotId) {
    await openDatabase();
    
    const slots = await getAllFromStore('teamSlots');
    const slot = slots.find(s => s.id === slotId);
    if (!slot || slot.slotType !== 'LIMITED') throw new Error("Invalid slot specified for Limited Reroll.");

    const teams = await getAllFromStore('teams');
    const team = teams.find(t => t.id === slot.teamId);
    const umas = await getAllFromStore('umas');

    const oldUma = umas.find(u => u.id === slot.umaId) || { id: null, name: 'Empty' };

    // Get all currently owned Limited Umas across all team slots
    const ownedLimitedIds = slots
        .filter(s => s.slotType === 'LIMITED' && s.umaId)
        .map(s => s.umaId);

    // Calculate Available Limited Pool (All active Limited Umas - Currently owned Limited Umas)
    const availableLimitedPool = umas.filter(u => u.type === 'LIMITED' && u.active && !ownedLimitedIds.includes(u.id));

    if (availableLimitedPool.length === 0) {
        throw new Error("No available Limited Umas remaining in shared pool for reroll!");
    }

    // Pick random unowned Limited Uma
    const newUma = availableLimitedPool[Math.floor(Math.random() * availableLimitedPool.length)];

    // Atomic update of target slot
    slot.umaId = newUma.id;
    slot.updatedAt = new Date().toISOString();
    await putToStore('teamSlots', slot);

    // Write audit events
    const timestamp = new Date().toISOString();
    const rerollEvent = {
        id: `reroll-${Date.now()}`,
        tournamentId: DEFAULT_TOURNAMENT_ID,
        teamId: team.id,
        slotId: slot.id,
        slotType: 'LIMITED',
        oldUmaId: oldUma.id,
        newUmaId: newUma.id,
        timestamp
    };
    await putToStore('rerollEvents', rerollEvent);

    const tournamentEvent = {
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
    };
    await putToStore('tournamentEvents', tournamentEvent);

    return {
        success: true,
        slotId: slot.id,
        oldUma,
        newUma
    };
}

// Atomic Free Reroll Logic
export async function rerollFreeSlot(slotId) {
    await openDatabase();

    const slots = await getAllFromStore('teamSlots');
    const slot = slots.find(s => s.id === slotId);
    if (!slot || slot.slotType !== 'FREE') throw new Error("Invalid slot specified for Free Reroll.");

    const teams = await getAllFromStore('teams');
    const team = teams.find(t => t.id === slot.teamId);
    const umas = await getAllFromStore('umas');

    const oldUma = umas.find(u => u.id === slot.umaId) || { id: null, name: 'Empty' };

    // Select random active Free Uma (duplicates allowed)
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

    return {
        success: true,
        slotId: slot.id,
        oldUma,
        newUma
    };
}

// Random Initial Draw Execution
export async function executeRandomInitialDraw() {
    await openDatabase();

    const teams = await getAllFromStore('teams');
    const slots = await getAllFromStore('teamSlots');
    const umas = await getAllFromStore('umas');

    const activeLimitedUmas = umas.filter(u => u.type === 'LIMITED' && u.active);
    const activeFreeUmas = umas.filter(u => u.type === 'FREE' && u.active);

    if (activeLimitedUmas.length < (teams.length * 4)) {
        throw new Error(`Insufficient Limited Umas in catalog! Requires at least ${teams.length * 4} active Limited Umas.`);
    }

    // Random shuffle of initial Limited pool
    const shuffledLimited = [...activeLimitedUmas].sort(() => 0.5 - Math.random());
    let limIndex = 0;

    teams.sort((a, b) => a.teamNumber - b.teamNumber).forEach(team => {
        // Assign 4 unique Limited Umas
        for (let i = 0; i < 4; i++) {
            const slot = slots.find(s => s.teamId === team.id && s.slotType === 'LIMITED' && s.slotIndex === i);
            if (slot) {
                slot.umaId = shuffledLimited[limIndex++].id;
                slot.updatedAt = new Date().toISOString();
            }
        }
        // Assign 2 Free Umas (duplicates allowed)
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

    // Update Tournament status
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

// Manual Slot Assignment
export async function manualAssignSlot(slotId, umaId) {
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

// Reset Initial Draw
export async function resetInitialDraw() {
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

// Lock Initial Pools
export async function lockInitialPools() {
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

// Add New Team with 4 Limited + 2 Free Slots
export async function createTeam(teamName) {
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

    // Create 4 Limited Slots + 2 Free Slots for the new team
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

    // Log event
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

// Settings Update
export async function updateTournamentSettings(rerollMode, rerollLimit) {
    await openDatabase();

    const tournament = await getFromStore('tournaments', DEFAULT_TOURNAMENT_ID);
    tournament.rerollMode = rerollMode;
    tournament.rerollLimit = rerollLimit ? parseInt(rerollLimit, 10) : null;
    tournament.updatedAt = new Date().toISOString();
    await putToStore('tournaments', tournament);

    return { success: true };
}

// Add/Edit Uma in Pool Catalog
export async function saveUmaToCatalog(umaData) {
    await openDatabase();
    umaData.updatedAt = new Date().toISOString();
    if (!umaData.id) {
        umaData.id = `u-custom-${Date.now()}`;
        umaData.createdAt = new Date().toISOString();
    }
    await putToStore('umas', umaData);
    return { success: true, uma: umaData };
}

// Toggle Active/Inactive Status for Uma in Catalog
export async function toggleUmaActiveStatus(umaId) {
    await openDatabase();
    const uma = await getFromStore('umas', umaId);
    if (!uma) throw new Error("Character not found");

    uma.active = !uma.active;
    uma.updatedAt = new Date().toISOString();
    await putToStore('umas', uma);
    return { success: true, active: uma.active };
}

// Switch Uma Pool Type (LIMITED <-> FREE)
export async function switchUmaType(umaId, newType) {
    await openDatabase();
    const slots = await getAllFromStore('teamSlots');
    const isAssigned = slots.some(s => s.umaId === umaId);
    if (isAssigned) {
        throw new Error("Cannot change pool type of a character currently assigned to a team slot. Release or reroll it first!");
    }

    const uma = await getFromStore('umas', umaId);
    if (!uma) throw new Error("Character not found");

    uma.type = newType;
    uma.updatedAt = new Date().toISOString();
    await putToStore('umas', uma);
    return { success: true, type: newType };
}

// Force Release Owned Limited Uma back to Available Pool
export async function forceReleaseLimitedUma(umaId) {
    await openDatabase();
    const slots = await getAllFromStore('teamSlots');
    const assignedSlot = slots.find(s => s.umaId === umaId);

    if (assignedSlot) {
        assignedSlot.umaId = null;
        assignedSlot.updatedAt = new Date().toISOString();
        await putToStore('teamSlots', assignedSlot);
    }

    const uma = await getFromStore('umas', umaId);
    const timestamp = new Date().toISOString();

    await putToStore('tournamentEvents', {
        id: `evt-release-${Date.now()}`,
        tournamentId: DEFAULT_TOURNAMENT_ID,
        teamId: assignedSlot ? assignedSlot.teamId : null,
        eventType: 'UMA_RELEASED',
        metadata: { info: `Admin force-released ${uma ? uma.name : 'Uma'} back to available pool` },
        timestamp
    });

    return { success: true };
}

// Delete Uma from Pool Catalog
export async function deleteUmaFromCatalog(umaId) {
    await openDatabase();
    const slots = await getAllFromStore('teamSlots');
    const isAssigned = slots.some(s => s.umaId === umaId);
    if (isAssigned) {
        throw new Error("Cannot delete a character currently assigned to a team slot. Release or reroll it first!");
    }

    const db = await openDatabase();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('umas', 'readwrite');
        const req = tx.objectStore('umas').delete(umaId);
        req.onsuccess = () => resolve({ success: true });
        req.onerror = () => reject(req.error);
    });
}

// Complete Database Reset
export async function resetTournamentData() {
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

// --------------------------------------------------------
// EXPORT & IMPORT BACKUP SYSTEM (JSON)
// --------------------------------------------------------

export async function exportBackupJSON() {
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
        data: {
            tournament,
            teams,
            umas,
            teamSlots,
            rerollEvents,
            tournamentEvents,
            settings
        }
    };

    return JSON.stringify(backup, null, 2);
}

export async function importBackupJSON(jsonString) {
    let parsed = null;
    try {
        parsed = JSON.parse(jsonString);
    } catch (e) {
        throw new Error("Invalid JSON format in backup file.");
    }

    if (!parsed || parsed.app !== 'UmaMusumeTournament' || !parsed.data) {
        throw new Error("Invalid tournament backup structure. Missing required data fields.");
    }

    const { tournament, teams, umas, teamSlots, rerollEvents, tournamentEvents, settings } = parsed.data;

    if (!tournament || !teams || !umas || !teamSlots) {
        throw new Error("Backup file is missing essential tournament stores.");
    }

    // Atomic wipe and restore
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
// PLAYER DATABASE & RANDOM ASSIGNMENT SERVICES
// --------------------------------------------------------

export async function addPlayer(name) {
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

export async function addBulkPlayers(namesArray) {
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

export async function deletePlayer(playerId) {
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

export async function randomlyAssignPlayersToTeams() {
    await openDatabase();

    const players = await getAllFromStore('players');
    const teams = await getAllFromStore('teams');

    if (!players || players.length === 0) {
        throw new Error("No players registered in database! Add player names first.");
    }
    if (!teams || teams.length === 0) {
        throw new Error("No teams available in database.");
    }

    // Fisher-Yates Shuffle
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

export async function clearPlayerAssignments() {
    await openDatabase();
    const players = await getAllFromStore('players');
    const teams = await getAllFromStore('teams');

    players.forEach(p => p.assignedTeamId = null);
    teams.forEach(t => t.players = []);

    await bulkPutToStore('players', players);
    await bulkPutToStore('teams', teams);
}

export async function assignManualTeamSquad(teamId, playerNamesArray) {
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

export async function assignPlayerToTeam(playerId, teamId) {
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

// --------------------------------------------------------
// BULK CLEAR DATABASE SERVICES
// --------------------------------------------------------

export async function bulkClearPlayers() {
    await openDatabase();
    await clearStore('players');
    const teams = await getAllFromStore('teams');
    teams.forEach(t => t.players = []);
    await bulkPutToStore('teams', teams);
    return { success: true };
}

export async function bulkClearRosters() {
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

export async function bulkClearHistory() {
    await openDatabase();
    await clearStore('tournamentEvents');
    await clearStore('rerollEvents');
    return { success: true };
}
