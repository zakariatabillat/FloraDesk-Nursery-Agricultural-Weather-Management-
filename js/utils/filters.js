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

export function sortPlants(plants, sortValue) {
    if (sortValue === "default") {
        return plants;
    }
    if (sortValue === "name-asc") {
        return plants.sort((a, b) => a.nom.localeCompare(b.nom));
    }
    if (sortValue === "name-desc") {
        return plants.sort((a, b) => b.nom.localeCompare(a.nom));
    }
    if (sortValue === "price-asc") {
        return plants.sort((a, b) => a.prix - b.prix);
    }
    if (sortValue === "price-desc") {
        return plants.sort((a, b) => b.prix - a.prix);
    }
    if (sortValue === "qty-asc") {
        return plants.sort((a, b) => a.quantite - b.quantite);
    }
    if (sortValue === "qty-desc") {
        return plants.sort((a, b) => b.quantite - a.quantite);
    }
}