// ========================================================
// UMA MUSUME TOURNAMENT — LOCAL APP CONFIGURATION
// ========================================================

export const APP_NAME = "Uma Musume Grand Prix 2026";
export const DEFAULT_TOURNAMENT_ID = "00000000-0000-0000-0000-000000000001";
export const DATABASE_NAME = "UmaTournamentDB";

// Helper to construct relative asset paths for GitHub Pages subfolders
export function getRelativePath(path) {
    const isSubfolder = window.location.pathname.includes('/pages/');
    if (isSubfolder) {
        return path.startsWith('/') ? `..${path}` : `../${path}`;
    }
    return path.startsWith('/') ? path.slice(1) : path;
}
