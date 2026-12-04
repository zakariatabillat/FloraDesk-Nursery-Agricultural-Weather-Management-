import { getCoordinates, getForecast } from "../api/weatherApi.js";

function getWateringTip(weather) {
    if (weather.precipitation > 0) {
        return "Pluie en cours : pas d'arrosage aujourd'hui.";
    } else if (weather.temperature >= 30) {
        return "Forte chaleur : arrosez tôt le matin et le soir.";
    } else if (weather.temperature >= 20) {
        return "Arrosage normal, de préférence le matin.";
    } else {
        return "Temps frais : arrosage léger.";
    }
}

function getWeatherIcon(code) {
    if (code === 0) {
        return "ti-sun";
    } else if (code <= 3) {
        return "ti-cloud";
    } else if (code <= 48) {
        return "ti-cloud-fog";
    } else if (code <= 67) {
        return "ti-cloud-rain";
    } else if (code <= 77) {
        return "ti-snowflake";
    } else if (code <= 82) {
        return "ti-cloud-rain";
    } else {
        return "ti-cloud-storm";
    }
}

function showWeather(name, weather) {
    const temp = Math.round(weather.temperature);
    const wind = Math.round(weather.wind);

    document.getElementById('weather-temp').textContent = `${temp}°`;
    document.getElementById('weather-city').textContent = name;
    document.getElementById('weather-details').textContent = `Vent ${wind} km/h · Pluie ${weather.precipitation} mm`;
    document.getElementById('weather-tip').textContent = getWateringTip(weather);
    document.getElementById('weather-icon').className = `ti ${getWeatherIcon(weather.code)}`;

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