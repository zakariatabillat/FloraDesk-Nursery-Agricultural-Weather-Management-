import { fetchPlants } from "./api/plantsApi.js";
import { renderPlants } from "./ui/renderPlants.js";
import { setLoading, showError } from "./ui/feedback.js";
import { initFormModal } from "./ui/formModal.js";

async function init() {
    setLoading(true);
    try {
        const plants = await fetchPlants();
        renderPlants(plants);
    } catch (error) {
        console.error('Fetch failed:', error.message);
        showError('Impossible de charger les plantes.');
    } finally {
        setLoading(false);
    }
}
initFormModal();
init();