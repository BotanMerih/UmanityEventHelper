// ========================================================
// UMA MUSUME TOURNAMENT — TEAMS & ROSTERS RENDERER
// ========================================================

import { renderUmaAvatarSVG, ALL_UMAS } from './umas.js';
import { openRerollConfirmation } from './reroll.js';

export function renderTeamsOverviewGrid(teams, slots, umas, containerId) {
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

        return `
            <div class="team-card fade-in-up">
                <div class="team-card-header">
                    <div class="team-card-title">
                        <span class="team-number-tag">T${String(team.teamNumber).padStart(2, '0')}</span>
                        <h2>${team.name}</h2>
                    </div>
                    <a href="pages/team.html?id=${team.id}" class="btn btn-secondary btn-sm">Manage Roster →</a>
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

export function renderSingleTeamRoster(team, slots, umas, currentUser, tournamentStatus, refreshCallback) {
    const titleEl = document.getElementById('team-title');
    const badgeEl = document.getElementById('team-status-badge');
    const gridEl = document.getElementById('team-roster-grid');

    if (titleEl) titleEl.innerText = team.name;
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

    // Wire up reroll buttons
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
