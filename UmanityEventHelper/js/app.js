// ========================================================
// UMA MUSUME TOURNAMENT — APP BOOTSTRAP & PAGE CONTROLLER
// ========================================================

import { updateNavbarAuthUI, getCurrentUser } from './auth.js';
import { 
    initDatabaseService, 
    fetchTournamentOverview, 
    updateTournamentSettings, 
    resetTournamentData,
    createTeam,
    saveUmaToCatalog 
} from './api.js';

import { renderTeamsOverviewGrid, renderSingleTeamRoster } from './teams.js';
import { renderInitialDrawUI } from './draw.js';
import { renderHistoryTimeline } from './history.js';
import { initBackupControls } from './backup.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Initialize Local Database (IndexedDB)
    await initDatabaseService();

    // 2. Sync Navigation & Auth UI
    updateNavbarAuthUI();
    highlightActiveNavLink();

    // 3. Fetch Core State & Render Current Page
    await refreshCurrentPage();
});

async function refreshCurrentPage() {
    const data = await fetchTournamentOverview();
    const currentUser = getCurrentUser();
    const path = window.location.pathname;

    // Detect Page View
    if (path.includes('team.html')) {
        initSingleTeamPage(data, currentUser);
    } else if (path.includes('admin.html')) {
        initAdminPage(data, currentUser);
    } else if (path.includes('history.html')) {
        initHistoryPage(data);
    } else {
        // Tournament Overview (default for index.html / tournament.html)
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

// --------------------------------------------------------
// PAGE HANDLERS
// --------------------------------------------------------

function initTournamentOverviewPage(data) {
    const { tournament, teams, slots, umas } = data;

    const statusBadge = document.getElementById('tournament-status-pill');
    if (statusBadge) {
        statusBadge.innerText = `STATUS: ${tournament.status}`;
        statusBadge.className = `badge ${tournament.status === 'ACTIVE' ? 'badge-status active' : 'badge-status setup'}`;
    }

    renderTeamsOverviewGrid(teams, slots, umas, 'overview-teams-grid');
}

function initSingleTeamPage(data, currentUser) {
    const { tournament, teams, slots, umas } = data;
    const urlParams = new URLSearchParams(window.location.search);
    let teamId = urlParams.get('id');

    if (!teamId && teams.length > 0) {
        teamId = teams[0].id;
    }

    const team = teams.find(t => t.id === teamId) || teams[0];
    if (!team) return;

    // Render team selector dropdown
    const selector = document.getElementById('team-select-dropdown');
    if (selector) {
        selector.innerHTML = teams.map(t => `<option value="${t.id}" ${t.id === team.id ? 'selected' : ''}>${t.name}</option>`).join('');
        selector.onchange = () => {
            window.location.href = `team.html?id=${selector.value}`;
        };
    }

    // Render Roster Cards
    renderSingleTeamRoster(team, slots, umas, currentUser, tournament.status, () => refreshCurrentPage());
}

function initAdminPage(data, currentUser) {
    const { tournament, teams, slots, umas } = data;

    // 1. Calculate Statistics from IndexedDB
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

    // 2. Initial Draw & Lock UI Controls
    renderInitialDrawUI(tournament, teams, slots, umas, () => refreshCurrentPage());

    // 3. Pool Management View (Available vs Owned)
    renderPoolManagementTables(slots, umas);

    // 4. Backup Export / Import Controls
    initBackupControls(() => refreshCurrentPage());

    // 5. Settings Form Wiring
    const modeSelect = document.getElementById('setting-reroll-mode');
    const limitInput = document.getElementById('setting-reroll-limit');
    const saveSettingsBtn = document.getElementById('btn-save-settings');

    if (modeSelect) modeSelect.value = tournament.rerollMode || 'UNLIMITED';
    if (limitInput) limitInput.value = tournament.rerollLimit || '';

    if (saveSettingsBtn) {
        saveSettingsBtn.onclick = async () => {
            await updateTournamentSettings(modeSelect.value, limitInput.value);
            alert("Settings updated in IndexedDB!");
            refreshCurrentPage();
        };
    }

    const resetBtn = document.getElementById('btn-reset-demo');
    if (resetBtn) {
        resetBtn.onclick = async () => {
            if (confirm("RESET TOURNAMENT?\n\nThis will permanently clear the current local tournament IndexedDB data and restore defaults.\n\nMake sure you have exported a backup first!")) {
                await resetTournamentData();
                alert("Tournament database reset to initial defaults.");
                refreshCurrentPage();
            }
        };
    }

    // 6. Add Team Form Wiring
    const addTeamForm = document.getElementById('form-add-team');
    if (addTeamForm) {
        addTeamForm.onsubmit = async (e) => {
            e.preventDefault();
            const name = document.getElementById('team-add-name').value.trim();
            if (!name) return;

            try {
                const res = await createTeam(name);
                alert(`New team created successfully: ${res.team.name}`);
                addTeamForm.reset();
                refreshCurrentPage();
            } catch (err) {
                alert("Error adding team: " + err.message);
            }
        };
    }

    // 7. Add Uma Form Wiring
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

function renderPoolManagementTables(slots, umas) {
    const container = document.getElementById('pool-management-container');
    if (!container) return;

    const ownedMap = new Map();
    slots.filter(s => s.slotType === 'LIMITED' && s.umaId).forEach(s => {
        ownedMap.set(s.umaId, s.teamId);
    });

    const limitedCatalog = umas.filter(u => u.type === 'LIMITED');
    const availableLimited = limitedCatalog.filter(u => !ownedMap.has(u.id));
    const ownedLimited = limitedCatalog.filter(u => ownedMap.has(u.id));

    container.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 24px;">
            <!-- Available Limited Table -->
            <div style="background: var(--bg-surface); padding: 20px; border-radius: var(--radius-lg); border: var(--glass-border);">
                <h3 style="font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; color: var(--limited-gold); margin-bottom: 14px;">
                    AVAILABLE LIMITED POOL (${availableLimited.length})
                </h3>
                <table class="pool-table">
                    <thead>
                        <tr>
                            <th>Character</th>
                            <th>Rarity</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${availableLimited.map(u => `
                            <tr>
                                <td><strong>${u.name}</strong></td>
                                <td><span class="badge badge-limited">LIMITED</span></td>
                                <td><span style="color: var(--accent-green);">Available in Pool</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <!-- Owned Limited Table -->
            <div style="background: var(--bg-surface); padding: 20px; border-radius: var(--radius-lg); border: var(--glass-border);">
                <h3 style="font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; color: var(--primary-cyan); margin-bottom: 14px;">
                    OWNED LIMITED UMAS (${ownedLimited.length})
                </h3>
                <table class="pool-table">
                    <thead>
                        <tr>
                            <th>Character</th>
                            <th>Rarity</th>
                            <th>Assigned Team</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ownedLimited.map(u => {
                            const teamId = ownedMap.get(u.id);
                            const teamNum = teamId ? teamId.replace('team-', '') : '?';
                            return `
                                <tr>
                                    <td><strong>${u.name}</strong></td>
                                    <td><span class="badge badge-limited">LIMITED</span></td>
                                    <td><span style="color: var(--primary-cyan); font-weight: 700;">Team ${String(teamNum).padStart(2, '0')}</span></td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function initHistoryPage() {
    renderHistoryTimeline('history-timeline-container');
}
