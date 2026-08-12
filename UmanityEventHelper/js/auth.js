// ========================================================
// UMA MUSUME TOURNAMENT — SINGLE ADMINISTRATOR SYSTEM
// ========================================================

export function getCurrentUser() {
    return {
        role: 'ADMIN',
        name: 'Tournament Administrator',
        mode: 'LOCAL_SINGLE_ADMIN'
    };
}

export function updateNavbarAuthUI() {
    const userContainer = document.getElementById('nav-user-container');
    if (!userContainer) return;

    userContainer.innerHTML = `
        <span class="badge badge-limited" title="Single Administrator Mode (IndexedDB)">
            ⚡ ADMIN MODE
        </span>
    `;
}
