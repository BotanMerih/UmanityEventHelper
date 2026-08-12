// ========================================================
// UMA MUSUME TOURNAMENT — REROLL & ANIMATION CONTROLLER
// ========================================================

import { rerollLimitedSlot, rerollFreeSlot } from './api.js';
import { ALL_UMAS, renderUmaAvatarSVG } from './umas.js';

let activeRerollCallback = null;

export function initRerollModal() {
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
                <div class="modal-body" id="modal-body">
                    <!-- Dynamic Body -->
                </div>
                <div class="modal-actions" id="modal-actions">
                    <button class="btn btn-secondary" id="modal-cancel-btn">Cancel</button>
                    <button class="btn btn-gold" id="modal-confirm-btn">Reroll</button>
                </div>
            </div>
        `;
        document.body.appendChild(backdrop);
    }

    const cancelBtn = document.getElementById('modal-cancel-btn');
    cancelBtn.onclick = () => closeRerollModal();
}

export function openRerollConfirmation({ slotId, slotType, currentUma, teamName, onComplete }) {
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

    titleEl.innerText = `REROLLED ${umaName.toUpperCase()}?`;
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
    actionsEl.style.display = 'none'; // Hide action buttons during shuffle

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

    // Start UI Slot Shuffle interval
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

    // Call Database API in parallel
    try {
        let result = null;
        if (isLimited) {
            result = await rerollLimitedSlot(slotId);
        } else {
            result = await rerollFreeSlot(slotId);
        }

        // Guarantee shuffle runs for at least 1.4s for visual excitement
        setTimeout(() => {
            clearInterval(shuffleInterval);
            revealRerollResult(result.new_uma, isLimited);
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
                ${newUma.name.toUpperCase()}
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

export function closeRerollModal() {
    const backdrop = document.getElementById('reroll-modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
}
