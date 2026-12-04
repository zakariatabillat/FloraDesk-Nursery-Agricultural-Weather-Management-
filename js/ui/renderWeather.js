import { getCoordinates, getForecast } from "../api/weatherApi.js";

export function initWeather() {
    const form = document.getElementById('weather-form');
    const cityInput = document.getElementById('city-input');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const city = cityInput.value.trim();
        try {
            const coords = await getCoordinates(city);
            const weather = await getForecast(coords.latitude, coords.longitude);
            console.log(coords.name, weather);
        } catch (error) {
            console.log(error.message);
        }
    });
}