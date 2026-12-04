export function createPlantCard(plant) {

    const li = document.createElement("li");
    li.className = "plant-card";
    li.dataset.id = plant.id;

    const h3 = document.createElement("h3");
    h3.textContent = plant.nom;
    h3.className = "plant-name";

    const price = document.createElement("p");
    price.textContent = `${plant.prix} DH`;
    price.className = "plant-price";

    const categorie = document.createElement("p");
    categorie.textContent = plant.categorie;
    categorie.className = "plant-category";

    const latin = document.createElement('p');
    latin.className = "plant-latin";
    latin.textContent = plant.nomScientifique;

    const quantity = document.createElement("p");
    quantity.textContent = `Stock: ${plant.quantite}`;
    quantity.className = "plant-stock";


    const plantRow = document.createElement("div");
    plantRow.className = "plant-row";
    plantRow.append(h3, price);
    const plantActions = document.createElement("div");
    plantActions.className = "plant-actions";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-link";
    editBtn.textContent = "Modifier";
    editBtn.dataset.action = "edit";
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-link btn-muted";
    deleteBtn.textContent = "Supprimer";
    deleteBtn.dataset.action = "delete";
    plantActions.append(editBtn, deleteBtn);


    const plantMeta = document.createElement("div");
    plantMeta.className = "plant-meta";
    plantMeta.append(categorie, quantity);


    const body = document.createElement("div");
    body.className = "plant-body";
    body.append(plantRow, latin, plantMeta, plantActions);

    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.nom;
    image.className = "plant-img";

    const media = document.createElement("div");
    media.className = "plant-media";
    media.append(image);
    if (plant.quantite <= 5) {
        const badge = document.createElement('span');
        badge.className = "badge-critical";
        badge.textContent = "Stock critique";
        media.append(badge);
        li.classList.add("is-critical");
    }


    li.append(media, body);

    return li;
}
export function renderPlants(plants) {
    const grid = document.getElementById("plant-grid");
    grid.replaceChildren();
    plants.forEach(plant => {
        const card = createPlantCard(plant);
        grid.append(card);
    });

    let word = "plantes";
    if (plants.length <= 1) {
        word = "plante";
    }
    const countPlants = document.getElementById('results-count');
    countPlants.textContent = `${plants.length} ${word}`;

    const emptyState = document.getElementById('empty-state');
    emptyState.hidden = plants.length > 0;
}