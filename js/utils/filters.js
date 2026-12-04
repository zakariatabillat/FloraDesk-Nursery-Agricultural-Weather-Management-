export function searchPlants(plants, term) {
    return plants.filter((p) => {
        return p.nom.toLowerCase().includes(term.toLowerCase()) || p.nomScientifique.toLowerCase().includes(term.toLowerCase());
    });
}

export function filterByCategory(plants, category) {
    if (category === "all") {
        return plants;
    } else {
        return plants.filter((p) => p.categorie === category);
    }
}