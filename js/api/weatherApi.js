// if i want only the cities of the world it is only enough to add this at the ened :&countryCode=MA
export async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json&countryCode=MA`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Erreur réseau.");
    }
    const data = await response.json();
    if (!data.results) {
        throw new Error("Ville introuvable.");
    }
    const place = data.results[0];
    return {
        latitude: place.latitude,
        longitude: place.longitude,
        name: place.name,
    };
}

export async function getForecast(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Erreur réseau.");
    }
    const data = await response.json();
    const current = data.current;
    return {
        temperature: current.temperature_2m,
        wind: current.wind_speed_10m,
        precipitation: current.precipitation,
        code: current.weather_code,
    };
}