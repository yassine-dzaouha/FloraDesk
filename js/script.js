import { loadPlants } from "./getData.js";

let plants = []; 

function createElem(tag, className = "", value=""){
    let elem = document.createElement(tag);
    elem.className = className;
    elem.textContent = value;
    return elem;
}

function createPlantCard(plant) {
    const article = createElem(
        "article",
        "overflow-hidden max-w-[400px] rounded-2xl border border-green-100 bg-white"
    );

    const imgDev = createElem("div", "relative bg-green-100");
    const img = createElem("img", "h-40 w-full object-cover");
    img.src = plant.image;
    img.alt = plant.name;
    imgDev.append(img);

    if (plant.quantity <= 5) {
        imgDev.append( createElem("span","absolute right-3 top-3 rounded-full bg-red-100 px-3 py-1.5 text-xs font-bold text-red-800", "Stock critique" ) );
    }

    const body = createElem("div", "p-4");

    const name = createElem("h3", "text-xl font-extrabold", plant.name)
    const name_scien = createElem("p", "block text-sm text-slate-600", plant.scientificName)
    const tags = createElem("div", "my-3 flex flex-wrap gap-2 text-xs font-semibold");
    tags.append(
        createElem("span", "rounded-full bg-green-100 px-2.5 py-1 text-green-900", plant.category),
        createElem("span", "rounded-full bg-amber-100 px-2.5 py-1 text-amber-800", plant.exposition)
    );

    const info = createElem("div", "mb-3 flex justify-between text-sm font-semibold");
    info.append(
        createElem("span", "", `${plant.quantity} unités`),
        createElem("span", "", `${plant.price} DH`)
    );

    const buttons = createElem("div", "grid grid-cols-2 gap-2");
    const editBtn = createElem("button", "h-11 rounded-xl border-2 border-green-700 text-sm font-semibold text-green-700 hover:bg-green-100", "Modifier");
    editBtn.dataset.edit = "edit";

    const deleteBtn = createElem("button", "h-11 rounded-xl border-2 border-red-700 text-sm font-semibold text-red-700 hover:bg-red-100", "Supprimer");
    deleteBtn.dataset.delete = "delete";

    buttons.append(editBtn, deleteBtn);

    body.append(name, name_scien, tags, info, buttons);

    article.append(imgDev, body);
    return article;
}

function showPlants(plants){
    const plants_count = document.getElementById("plants-count");
    const empty_state = document.getElementById("empty-state");
    const plants_articles = document.getElementById("plants-articles");
    plants_count.textContent = `${plants.length} plantes`

    if(!plants.length){
        empty_state.hidden = false;
        return
    }
    else {
        empty_state.hidden = true;
    }

    plants.forEach(plant => {
        const article = createPlantCard(plant);
        plants_articles.append(article);
    });
}









async function init(){
    plants = await loadPlants();
    showPlants(plants);
}

init();