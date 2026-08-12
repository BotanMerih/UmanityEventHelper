// ========================================================
// UMA MUSUME TOURNAMENT — INITIAL DRAW & ADMIN DRAW CONTROL
// ========================================================

import { executeRandomInitialDraw, manualAssignSlot, resetInitialDraw, lockInitialPools } from './api.js';

export function renderInitialDrawUI(tournament, teams, slots, umas, refreshCallback) {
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

            <!-- MANUAL ASSIGNMENT GRID -->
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

    // 1. Random Draw Handler
    const randomBtn = document.getElementById('btn-random-draw');
    if (randomBtn) {
        randomBtn.onclick = async () => {
            if (confirm("Execute random initial draw for all 10 teams?\n\nThis will randomly assign 4 unique Limited + 2 Free Umas per team.")) {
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

    // 2. Reset Initial Draw Handler
    const resetDrawBtn = document.getElementById('btn-reset-draw');
    if (resetDrawBtn) {
        resetDrawBtn.onclick = async () => {
            if (confirm("RESET INITIAL DRAW?\n\nThis will clear all current initial slot assignments and allow you to perform another draw.")) {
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

    // 3. Lock Initial Pools Handler
    const lockBtn = document.getElementById('btn-lock-pools');
    if (lockBtn) {
        lockBtn.onclick = async () => {
            if (confirm("LOCK INITIAL POOLS?\n\nAfter locking the initial pools, the normal reroll phase will begin.\nThis action should not normally be reversed.")) {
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

    // 4. Manual Dropdown Selection Handlers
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

    // Get all assigned Limited Umas across all teams to enforce dropdown uniqueness
    const assignedLimitedIds = slots
        .filter(s => s.slotType === 'LIMITED' && s.umaId)
        .map(s => s.umaId);

    return `
        <div style="background: var(--bg-surface-elevated); border-radius: var(--radius-md); padding: 16px; border: var(--glass-border);">
            <div style="font-weight: 700; font-size: 1rem; color: var(--primary-cyan); margin-bottom: 10px;">
                ${team.name}
            </div>

            <!-- Limited Slots Dropdowns -->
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

            <!-- Free Slots Dropdowns -->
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
