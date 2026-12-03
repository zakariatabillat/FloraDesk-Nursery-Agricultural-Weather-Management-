export function initDeleteModal() {
    let deletingId = null;
    const confirmDialog = document.getElementById('confirm-dialog');
    const cancelBtn = document.getElementById('confirm-cancel');
    const grid = document.getElementById('plant-grid');
    grid.addEventListener('click', (e) => {
        if (e.target.dataset.action !== "delete") {
            return;
        }
        const card = e.target.closest('.plant-card');
        const id = Number(card.dataset.id);
        confirmDialog.showModal();
    });
    cancelBtn.addEventListener('click', () => {
        confirmDialog.close();
    });
}

