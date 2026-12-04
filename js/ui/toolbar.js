import { filterByCategory, searchPlants, sortPlants } from "../utils/filters.js";
import { state } from "../state.js";
import { renderPlants } from "./renderPlants.js";

export function applyFilters() {

    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');

    let list = state.plants;
    list = searchPlants(list, searchInput.value);
    list = filterByCategory(list, categorySelect.value);
    list = sortPlants(list, sortSelect.value);
    renderPlants(list);
}

export function initToolbar() {
    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');

    searchInput.addEventListener('input', applyFilters);
    categorySelect.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applyFilters);
}
