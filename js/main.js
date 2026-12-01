import { fetchPlants } from "./api/plantsApi.js";

async function init() {
    try {
        const plants = await fetchPlants();
        console.log(plants);
    } catch (error) {
        console.error('Fetch failed:', error.message);
    }
}
init();