export async function fetchPlants() {
    const response = await fetch('data/plants.json');

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
}