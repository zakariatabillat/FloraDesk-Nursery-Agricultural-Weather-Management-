import { nomRegex, latinRegex, quantiteRegex, prixRegex, imageRegex, validatePlant} from "../utils/validators.js";
export function initFormModal() {
    const btn = document.getElementById('add-btn');
    const dialogue = document.getElementById('plant-dialog');
    btn.addEventListener('click', () => dialogue.showModal());
    const closeX = document.getElementById('plant-dialog-close');
    const annuler = document.getElementById('plant-cancel');
    closeX.addEventListener('click', () => dialogue.close());
    annuler.addEventListener('click', () => dialogue.close());
    const form = document.getElementById('plant-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const info = {
            nom: document.getElementById("plant-nom").value,
            nomScientifique: document.getElementById("plant-latin").value,
            categorie: document.getElementById("plant-categorie").value,
            exposition: document.getElementById("plant-exposition").value,
            quantite: document.getElementById("plant-quantite").value,
            prix: document.getElementById("plant-prix").value,
            image: document.getElementById("plant-image").value,
        };
        console.log(info);
        // console.log("nom", nomRegex.test(info.nom));
        // console.log("latin", latinRegex.test(info.nomScientifique));
        // console.log("quantite", quantiteRegex.test(info.quantite));
        // console.log("prix", prixRegex.test(info.prix));
        // console.log("image", imageRegex.test(info.image));
        console.log(validatePlant(info));


    });
}