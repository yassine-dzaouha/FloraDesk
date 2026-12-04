export async function loadPlants() {
    const res = await fetch('data/plants.json');
    if (!res.ok) throw new Error('Impossible de charger plants.json');
    const data = await res.json();
    return data.plants;
}

export async function appendCatExpo(){
    let plants = await loadPlants();
    let categorys = [];
    let expositions = [];
    plants.forEach(element => {
        if(!categorys.includes(element.category)){
            categorys.push(element.category);
        }
    });

    plants.forEach(element => {
        if(!expositions.includes(element.exposition)){
            expositions.push(element.exposition);
        }
    });

    const categoryInput = document.getElementById("category");
    const expoInput = document.getElementById("expo");

    categorys.forEach((cat)=>{
        const option = document.createElement("option");
        option.textContent = cat;
        option.value = cat;
        categoryInput.append(option);
    });

    expositions.forEach((exp)=>{
        const option = document.createElement("option");
        option.textContent = exp;
        option.value = exp;
        expoInput.append(option);
    });
}