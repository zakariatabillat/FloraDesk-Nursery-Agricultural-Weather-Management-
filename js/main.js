import { fetchPlants } from "./api/plantsApi.js";
import { renderPlants } from "./ui/renderPlants.js";
import { setLoading, showError } from "./ui/feedback.js";
import { initFormModal } from "./ui/formModal.js";
import { state } from "./state.js";
import { initDeleteModal } from "./ui/deleteModal.js";

async function init() {
    setLoading(true);
    try {
        state.plants = await fetchPlants();
        renderPlants(state.plants);
    } catch (error) {
        console.error('Fetch failed:', error.message);
        showError('Impossible de charger les plantes.');
    } finally {
        setLoading(false);
    }
}
initFormModal();
initDeleteModal()
init();