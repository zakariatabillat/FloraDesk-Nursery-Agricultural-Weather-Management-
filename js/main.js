import { fetchPlants } from "./api/plantsApi.js";
import { renderPlants } from "./ui/renderPlants.js";
import { setLoading, showError } from "./ui/feedback.js";
import { initFormModal } from "./ui/formModal.js";
import { state } from "./state.js";
import { initDeleteModal } from "./ui/deleteModal.js";
import { renderKpis } from "./ui/renderKpis.js";
import { initToolbar } from "./ui/toolbar.js";
import { initWeather } from "./ui/renderWeather.js";

async function init() {
    setLoading(true);
    try {
        state.plants = await fetchPlants();
        renderPlants(state.plants);
        renderKpis(state.plants);
    } catch (error) {
        console.error('Fetch failed:', error.message);
        showError('Impossible de charger les plantes.');
    } finally {
        setLoading(false);
    }
}
initFormModal();
initToolbar();
initWeather()
initDeleteModal();
init();
