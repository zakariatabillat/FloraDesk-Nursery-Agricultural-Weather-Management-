import { searchPlants } from "../utils/filters.js";
import { state } from "../state.js";

export function initToolbar(){
    const searchInput=document.getElementById('search-input');
    searchInput.addEventListener('input' , () =>{
        console.log(searchPlants(state.plants, searchInput.value));
         });
}
