export async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Erreur réseau");
    }
    const data = await response.json();
    if (!data.results) {
        throw new Error("Ville introuvable");
    }
    const place= data.results[0];
    return {
        latitude: place.latitude,
        longitude: place.longitude,
        name: place.name
    };
}