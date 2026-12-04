import { getCoordinates, getForecast } from "../api/weatherApi.js";

function showWeather(name, weather) {
    const temp = Math.round(weather.temperature);
    const wind = Math.round(weather.wind);

    document.getElementById('weather-temp').textContent = `${temp}°`;
    document.getElementById('weather-city').textContent = name;
    document.getElementById('weather-details').textContent = `Vent ${wind} km/h · Pluie ${weather.precipitation} mm`;

    const headerSpan = document.getElementById('header-weather').querySelector('span');
    headerSpan.textContent = `${temp}°`;
}

export function initWeather() {
    const form = document.getElementById('weather-form');
    const cityInput = document.getElementById('city-input');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const city = cityInput.value.trim();
        try {
            const coords = await getCoordinates(city);
            const weather = await getForecast(coords.latitude, coords.longitude);
            showWeather(coords.name, weather)
        } catch (error) {
            console.log(error.message);
        }
    });
}