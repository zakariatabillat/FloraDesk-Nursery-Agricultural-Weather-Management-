import { fetchPlants } from "./api/plantsApi.js";
import { renderPlants } from "./ui/renderPlants.js";

async function init() {
    try {
        const plants = await fetchPlants();
        renderPlants(plants);
      
    } catch (error) {
        console.error('Fetch failed:', error.message);
    }
}
init();