export async function loadPlants() {
    const res = await fetch('data/plants.json');
    if (!res.ok) throw new Error('Impossible de charger plants.json');
    const data = await res.json();
    return data.plants;
}
