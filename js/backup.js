// ========================================================
// UMA MUSUME TOURNAMENT — BACKUP EXPORT & IMPORT CONTROLLER
// ========================================================

import { exportBackupJSON, importBackupJSON } from './db/service.js';

export function initBackupControls(refreshCallback) {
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
        importBtn.onclick = () => {
            fileInput.click();
        };

        fileInput.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            if (!confirm("IMPORT TOURNAMENT BACKUP?\n\nThis action will replace your current local tournament data with the contents of the backup file.\n\nContinue?")) {
                fileInput.value = '';
                return;
            }

            try {
                const reader = new FileReader();
                reader.onload = async (event) => {
                    try {
                        const jsonText = event.target.result;
                        await importBackupJSON(jsonText);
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
