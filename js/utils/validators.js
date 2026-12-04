export const nomRegex = /^[a-zA-ZÀ-ÿ' -]{2,50}$/;
export const latinRegex = /^[a-zA-Z .-]{2,80}$/;
export const quantiteRegex = /^\d{1,4}$/;
export const prixRegex = /^\d{1,5}([.,]\d{1,2})?$/;
export const imageRegex = /^(https?:\/\/|assets\/images\/)\S+$/;

export function validatePlant(info) {
    const errors = {};

    if (!nomRegex.test(info.nom)) {
        errors.nom = "Le nom doit contenir 2 à 50 lettres.";
    }

    if (!quantiteRegex.test(info.quantite)) {
        errors.quantite = "Quantité : nombre entier de 0 à 9999.";
    }

    if (!prixRegex.test(info.prix)) {
        errors.prix = "Prix invalide, exemple : 45,50.";
    }

    if (!info.categorie) {
        errors.categorie = "Choisissez une catégorie.";
    }

    if (!info.exposition) {
        errors.exposition = "Choisissez une exposition.";
    }

    if (info.nomScientifique && !latinRegex.test(info.nomScientifique)) {
        errors.nomScientifique = "Nom scientifique : lettres, espaces, points ou tirets.";
    }

    if (info.image && !imageRegex.test(info.image)) {
        errors.image = "L'URL doit commencer par http://, https:// ou assets/images/.";
    }

    return errors;
}
