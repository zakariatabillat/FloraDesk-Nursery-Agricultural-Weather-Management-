export function searchPlants(plants, term) {
    return plants.filter( (p) => {
      return p.nom.toLowerCase().includes(term.toLowerCase()) || p.nomScientifique.toLowerCase().includes(term.toLowerCase());
    });
}