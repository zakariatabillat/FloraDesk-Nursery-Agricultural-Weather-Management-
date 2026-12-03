import { validatePlant } from "../utils/validators.js";
import { state } from "../state.js";
import { renderPlants } from "./renderPlants.js";
import { renderKpis } from "./renderKpis.js";

const errorIds = {
    nom: "plant-nom-error",
    nomScientifique: "plant-latin-error",
    categorie: "plant-categorie-error",
    exposition: "plant-exposition-error",
    quantite: "plant-quantite-error",
    prix: "plant-prix-error",
    image: "plant-image-error",
};
function clearFieldErrors() {
    for (const key in errorIds) {
        const errorEl = document.getElementById(errorIds[key]);
        errorEl.textContent = "";
    }
}

function showFieldErrors(errors) {
    for (const key in errors) {
        const errorEl = document.getElementById(errorIds[key]);
        errorEl.textContent = errors[key];
    }
}


export function initFormModal() {
    let editingId = null;
    const title=document.getElementById('plant-dialog-title');
    const btn = document.getElementById('add-btn');
    const dialogue = document.getElementById('plant-dialog');
    btn.addEventListener('click', () => {
        editingId = null;
        title.textContent="Ajouter une plante";
        form.reset();
        clearFieldErrors();
        dialogue.showModal();
    });
    const closeX = document.getElementById('plant-dialog-close');
    const annuler = document.getElementById('plant-cancel');
    closeX.addEventListener('click', () => dialogue.close());
    annuler.addEventListener('click', () => dialogue.close());
    const form = document.getElementById('plant-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearFieldErrors();
        const info = {
            nom: document.getElementById("plant-nom").value,
            nomScientifique: document.getElementById("plant-latin").value,
            categorie: document.getElementById("plant-categorie").value,
            exposition: document.getElementById("plant-exposition").value,
            quantite: document.getElementById("plant-quantite").value,
            prix: document.getElementById("plant-prix").value,
            image: document.getElementById("plant-image").value,
        };
        const errors = validatePlant(info);
        showFieldErrors(errors);
        if (Object.keys(errors).length > 0) {
            return;
        }
        info.quantite = Number(info.quantite);
        info.prix = Number(info.prix.replace(",", "."));
        if (editingId) {
            info.id = editingId;
            const index = state.plants.findIndex((p) => p.id === info.id);
            state.plants[index] = info;
        } else {
            info.id = Date.now();
            state.plants.push(info);
        }
        renderPlants(state.plants);
        renderKpis(state.plants);
        form.reset();
        dialogue.close();
    });
    const grid = document.getElementById('plant-grid');
    grid.addEventListener('click', (e) => {
        if (e.target.dataset.action !== "edit") {
            return;
        }
        const card = e.target.closest('.plant-card');
        const id = Number(card.dataset.id);
        editingId = id;
        const plant = state.plants.find((p) => p.id === id);
        document.getElementById("plant-nom").value = plant.nom;
        document.getElementById("plant-latin").value = plant.nomScientifique;
        document.getElementById("plant-categorie").value = plant.categorie;
        document.getElementById("plant-exposition").value = plant.exposition;
        document.getElementById("plant-quantite").value = plant.quantite;
        document.getElementById("plant-prix").value = plant.prix;
        document.getElementById("plant-image").value = plant.image;
        title.textContent="Modifier la plante";
        clearFieldErrors();
        dialogue.showModal();
    });
} 
