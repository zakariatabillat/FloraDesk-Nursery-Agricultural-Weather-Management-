import { fetchPlants } from "./api/plantsApi.js";
import { renderPlants } from "./ui/renderPlants.js";
import { setLoading } from "./ui/feedback.js";

async function init() {
    setLoading(true);
    try {
        const plants = await fetchPlants();
        renderPlants(plants);
    } catch (error) {
        console.error('Fetch failed:', error.message);
    } finally {
        setLoading(false);
    }
}
init();