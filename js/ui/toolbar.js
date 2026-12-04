import { filterByCategory, searchPlants } from "../utils/filters.js";
import { state } from "../state.js";
import { renderPlants } from "./renderPlants.js";

export function initToolbar() {
    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-filter');

    function applyFilters() {
        let list = state.plants;
        list = searchPlants(list, searchInput.value);
        list = filterByCategory(list, categorySelect.value);
        renderPlants(list);
    }
    
    searchInput.addEventListener('input', applyFilters);
    categorySelect.addEventListener('change', applyFilters);
}
