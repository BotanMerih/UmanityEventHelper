// ========================================================
// UMA MUSUME TOURNAMENT — EVENT HISTORY & TIMELINE
// ========================================================

import { getEventHistory } from './api.js';

export async function renderHistoryTimeline(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const events = await getEventHistory();

    if (!events || events.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); padding: 40px; background: var(--bg-surface); border-radius: var(--radius-md);">
                No tournament activity recorded yet.
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="timeline-list">
            ${events.map(event => {
                const icon = getEventIcon(event.eventType);
                const title = getEventTitle(event);
                const meta = getEventMeta(event);
                const timeStr = event.timestamp ? new Date(event.timestamp).toLocaleTimeString() : 'Just now';

                return `
                    <div class="timeline-item">
                        <div class="timeline-icon">
                            ${icon}
                        </div>
                        <div class="timeline-content">
                            <div class="timeline-title">${title}</div>
                            <div class="timeline-meta">${meta}</div>
                        </div>
                        <div class="timeline-time">${timeStr}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function getEventIcon(type) {
    switch (type) {
        case 'LIMITED_REROLL': return '⚡';
        case 'FREE_REROLL': return '🔄';
        case 'INITIAL_DRAW_RANDOM': return '🎲';
        case 'INITIAL_DRAW_RESET': return '↺';
        case 'INITIAL_DRAW_LOCKED': return '🔒';
        default: return '📋';
    }
}

function getEventTitle(event) {
    const meta = event.metadata || {};
    switch (event.eventType) {
        case 'LIMITED_REROLL':
            return `<strong>${meta.team_name || 'Team'}</strong> performed Limited Reroll`;
        case 'FREE_REROLL':
            return `<strong>${meta.team_name || 'Team'}</strong> performed Free Reroll`;
        case 'INITIAL_DRAW_RANDOM':
            return `<strong>Initial Draw Executed</strong>`;
        case 'INITIAL_DRAW_RESET':
            return `<strong>Initial Draw Reset</strong>`;
        case 'INITIAL_DRAW_LOCKED':
            return `<strong>Initial Pools Locked by Administrator</strong>`;
        default:
            return `Tournament Action (${event.eventType})`;
    }
}

function getEventMeta(event) {
    const meta = event.metadata || {};
    switch (event.eventType) {
        case 'LIMITED_REROLL':
        case 'FREE_REROLL':
            return `<span style="color: #ffb703;">${meta.old_uma || 'Empty'}</span> ➔ <span style="color: #00f0ff; font-weight: 700;">${meta.new_uma}</span>`;
        case 'INITIAL_DRAW_RANDOM':
            return `4 Limited + 2 Free Umas distributed across 10 teams`;
        case 'INITIAL_DRAW_RESET':
            return `All initial slot assignments cleared`;
        case 'INITIAL_DRAW_LOCKED':
            return `Reroll phase enabled for active teams`;
        default:
            return meta.info || JSON.stringify(meta);
    }
}
