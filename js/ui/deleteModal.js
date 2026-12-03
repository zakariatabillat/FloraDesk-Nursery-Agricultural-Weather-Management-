import { state } from "../state.js";
import { renderPlants } from "./renderPlants.js";
import { renderKpis } from "./renderKpis.js";

export function initDeleteModal() {
    let deletingId = null;
    const confirmDialog = document.getElementById('confirm-dialog');
    const cancelBtn = document.getElementById('confirm-cancel');
    const okBtn=document.getElementById('confirm-ok');
    const grid = document.getElementById('plant-grid');
    grid.addEventListener('click', (e) => {
        if (e.target.dataset.action !== "delete") {
            return;
        }
        const card = e.target.closest('.plant-card');
        const id = Number(card.dataset.id);
        deletingId = id;
        confirmDialog.showModal();
    });
    cancelBtn.addEventListener('click', () => {
        confirmDialog.close();
    });
    okBtn.addEventListener('click', () =>{
        state.plants=state.plants.filter( (p) => p.id !== deletingId );
        renderPlants(state.plants);
        renderKpis(state.plants);
        confirmDialog.close();
    });
}

