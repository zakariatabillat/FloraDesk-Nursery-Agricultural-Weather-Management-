import { fetchPlants } from "./api/plantsApi.js";
import { createPlantCard } from "./ui/renderPlants.js";

async function init() {
    try {
        const plants = await fetchPlants();
        const grid = document.getElementById("plant-grid");
        plants.forEach(plant => {
            const card = createPlantCard(plant);
            grid.append(card);
        });
    } catch (error) {
        console.error('Fetch failed:', error.message);
    }
}
init();