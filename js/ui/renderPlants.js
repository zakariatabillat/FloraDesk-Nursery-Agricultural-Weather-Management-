export function createPlantCard(plant) {
    const li = document.createElement("li");
    const h3 = document.createElement("h3");
    h3.textContent = plant.nom;
    li.append(h3);
    const categorie = document.createElement("p");
    categorie.textContent = plant.categorie;
    categorie.className = "plant-category";
    li.append(categorie);
    const price = document.createElement("p");
    price.textContent = `${plant.prix} DH`;
    price.className = "plant-price";
    li.append(price);
    const quantity = document.createElement("p");
    quantity.textContent = `Stock: ${plant.quantite}`;
    quantity.className = "plant-quantity";
    li.append(quantity);
    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.nom;
    image.className = "plant-image";
    li.prepend(image);
    return li;
}
export function renderPlants(plants) {
    const grid = document.getElementById("plant-grid");
    plants.forEach(plant => {
        const card = createPlantCard(plant);
        grid.append(card);
    });
    const countPlants = document.getElementById('results-count');
    countPlants.textContent = `${plants.length} plantes`;
}