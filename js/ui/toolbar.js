import { searchPlants } from "../utils/filters.js";
import { state } from "../state.js";
import { renderPlants } from "./renderPlants.js";

export function initToolbar(){
    const searchInput=document.getElementById('search-input');
    searchInput.addEventListener('input' , () =>{
        renderPlants(searchPlants(state.plants, searchInput.value));
         });
}
