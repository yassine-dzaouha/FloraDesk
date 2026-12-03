import { appendCatExpo, loadPlants } from "./getData.js";

let plants = [];

let plantEditId = null;

// select all elements needed 
const dialog = document.getElementById('plant-dialog');
const plants_count = document.getElementById("plants-count");
const empty_state = document.getElementById("empty-state");
const plants_articles = document.getElementById("plants-articles");
const nameInput = document.getElementById("name");
const nameSciInput = document.getElementById("sci");
const categoryInput = document.getElementById("category");
const expoInput = document.getElementById("expo");
const qtyInput = document.getElementById("qty");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
const form = document.getElementById("plant-form");
const errName = document.getElementById("err-name");
const errSci = document.getElementById("err-sci");
const errQty = document.getElementById("err-qty");
const errPrice = document.getElementById("err-price");
const errImage = document.getElementById("err-image");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const kpiRefs = document.getElementById("kpi-refs");
const kpiValue = document.getElementById("kpi-value");
const kpiQty = document.getElementById("kpi-qty");
const kpiCritical = document.getElementById("kpi-critical");
const resetBtn = document.getElementById("reset-filters");
const weatherResult = document.getElementById("weather-result");

const cityInput = document.getElementById("city-input");
const list = document.getElementById("cities");
const weatherError = document.getElementById("weather-error");
const meteoSearch = document.getElementById("meteo-search");
const weatherLoader = document.getElementById("weather-loader");
const wxTemp = document.getElementById("wx-temp");
const wxDesc = document.getElementById("wx-desc");
const wxWind = document.getElementById("wx-wind");
const wxRain = document.getElementById("wx-rain");
const wxHum = document.getElementById("wx-hum");
const wxAdvice = document.getElementById("wx-advice");

const btnAdd = document.getElementById('btn-add');
const btnCancel = document.getElementById('btn-cancel');

function openAddDialog() {
    form.reset();        
    nameInput.disabled = false;
    nameSciInput.disabled = false;
    expoInput.disabled = false;
    imageInput.disabled = false;                 
    document.getElementById('dialog-title').textContent = 'Ajouter une plante';
    dialog.showModal();                                   
}

btnAdd.addEventListener('click', ()=>{
    openAddDialog();
});                  
btnCancel.addEventListener('click', () => {
    dialog.close();
    plantEditId = null;
});  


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
    img.src = plant.image || "../assets/images/OIP.webp" ;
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
    editBtn.dataset.edit = plant.id;

    const deleteBtn = createElem("button", "h-11 rounded-xl border-2 border-red-700 text-sm font-semibold text-red-700 hover:bg-red-100", "Supprimer");
    deleteBtn.dataset.delete = plant.id;

    buttons.append(editBtn, deleteBtn);

    body.append(name, name_scien, tags, info, buttons);

    article.append(imgDev, body);
    return article;
}

function showPlants(plants){
    plants_count.textContent = `${plants.length} plantes`
    plants_articles.textContent = "";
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

    
    applyKpis();
}

function appendFilterCats(){
    let categorys = []
    plants.forEach(element => {
        if(!categorys.includes(element.category)){
            categorys.push(element.category);
        }
    });

    categorys.forEach((cat)=>{
        const option = document.createElement("option");
        option.textContent = cat;
        option.value = cat;
        categoryFilter.append(option);
    });
}

function formInputsvalidate(){
    const borderRed = "border-red-600";
    let valid = true;
    nameInput.addEventListener("input" , ()=>{
        const reg = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,49}$/;
        if(!reg.test(nameInput.value.trim())) {
            errName.textContent = "Nom invalide (2 à 50 lettres, espaces et tirets autorisés)."
            nameInput.classList.add(borderRed);
            valid = false;
        }
        else {
            errName.textContent = "";
            nameInput.classList.remove(borderRed);
            valid = true;
        }
    });

    nameSciInput.addEventListener("input" , ()=>{
        const reg = /^[A-Za-z][A-Za-z' -]{1,49}$/;
        if(!reg.test(nameSciInput.value.trim())) {
            errSci.textContent = "Nom scientifique invalide (2 à 50 lettres, espaces et tirets autorisés)."
            nameSciInput.classList.add(borderRed);
            valid = false;
        }
        else {
            errSci.textContent = "";
            nameSciInput.classList.remove(borderRed);
            valid = true;
        }
    });

    qtyInput.addEventListener("input" , ()=>{
        const reg = /^\d{1,5}$/;
        if(!reg.test(qtyInput.value.trim())) {
            errQty.textContent = "Quantité invalide (entier positif ou nul, ex. 12)."
            qtyInput.classList.add(borderRed);
            valid = false;
        }
        else {
            errQty.textContent = "";
            qtyInput.classList.remove(borderRed);
            valid = true;
        }
    });


    priceInput.addEventListener("input" , ()=>{
        const reg = /^(?!0+(\.0+)?$)\d{1,6}(\.\d{1,2})?$/;
        if(!reg.test(priceInput.value.trim())) {
            errPrice.textContent = "Prix invalide (nombre positif, ex. 25 ou 25.50)."
            priceInput.classList.add(borderRed);
            valid = false;
        }
        else {
            errPrice.textContent = "";
            priceInput.classList.remove(borderRed);
            valid = true;
        }
    });

    imageInput.addEventListener("input" , ()=>{
        const reg =  /^$|^https?:\/\/[^\s/$.?#][^\s]*$/i;
        if(!reg.test(imageInput.value.trim())) {
            errImage.textContent = "URL invalide (doit commencer par http:// ou https://)."
            imageInput.classList.add(borderRed);
            valid = false;
        }
        else {
            errImage.textContent = "";
            imageInput.classList.remove(borderRed);
            valid = true;
        }

    });
    return valid;
}

function validation(){
    
    const borderRed = "border-red-600";
    let valid = formInputsvalidate();

    if(!nameInput.value.trim()){
        errName.textContent = "chomp obligatoire !"
        nameInput.classList.add(borderRed);
        valid = false;
    }

    if(!nameSciInput.value.trim()){
        errSci.textContent = "chomp obligatoire !"
        nameSciInput.classList.add(borderRed);
        valid = false;
    }

    if(!qtyInput.value.trim()){
        errQty.textContent = "chomp obligatoire !"
        qtyInput.classList.add(borderRed);
        valid = false;
    }

    if(!priceInput.value.trim()){
        errPrice.textContent = "chomp obligatoire !"
        priceInput.classList.add(borderRed);
        valid = false;
    }

    return valid;
}

function addPlant(){
    if(!validation()){
        return ;
    }
    let plant = {
        "id": crypto.randomUUID(),
        "name": nameInput.value.trim(),
        "scientificName": nameSciInput.value.trim(),
        "category": categoryInput.value,
        "exposition": expoInput.value,
        "quantity": Number(qtyInput.value.trim()),
        "price": Number(priceInput.value.trim()),
        "image": imageInput.value.trim() 
    }
    plants.unshift(plant);
    form.reset();
    dialog.close();
}

function setEditValues(id){
    form.reset();                  
    dialog.showModal();                               
    document.getElementById('dialog-title').textContent = 'Modifier une plante';
    const plant = plants.find((plant)=> id == plant.id);

    nameInput.value = plant.name;
    nameSciInput.value = plant.scientificName;
    categoryInput.value = plant.category;
    expoInput.value = plant.exposition;
    qtyInput.value = plant.quantity;
    priceInput.value = plant.price;
    imageInput.value = plant.image;

    nameInput.disabled = true;
    nameSciInput.disabled = true;
    expoInput.disabled = true;
    imageInput.disabled = true;
}

function editPlant(id){
    const plant = plants.find((plant)=> id == plant.id);
    
    plant.category =  categoryInput.value
    plant.quantity =  Number(qtyInput.value.trim())
    plant.price =  Number(priceInput.value.trim())
    
    plantEditId = null;
    form.reset();
    dialog.close();
}

function deletePlant(id){

    const plant = plants.find((plant)=> id == plant.id);

    if(!confirm(`Voulez-vous vraiment supprimer « ${plant.name} » ? `)){
        return
    }

    const PlantIndex = plants.indexOf(plant)
    plants.splice(PlantIndex,1);
    localStorage.setItem("plants", JSON.stringify(plants));
}

function sortPlants(plants){
    let sortValue = sortSelect.value;

    if(sortValue == "none"){
        return plants;
    }

    if(sortValue == "A-Z"){
        return plants.sort((a, b)=> a.name.localeCompare(b.name, "fr"));
    }

    if(sortValue == "Z-A"){
        return plants.sort((a, b)=> b.name.localeCompare(a.name, "fr"));
    }

    if(sortValue == "price_crois"){
        return plants.sort((a, b)=> a.price - b.price);
    }

    if(sortValue == "price_decrois"){
        return plants.sort((a, b)=> b.price - a.price);
    }
    
    if(sortValue == "qnt_crois"){
        return plants.sort((a, b)=> a.quantity - b.quantity);
    }
}

function filtredPlants(){
    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value

    const filtredPlantsArray = plants.filter((plant)=>{
        let searchedPlants = plant.name.toLowerCase().includes(search) || plant.scientificName.toLowerCase().includes(search);

        let filtredCat ;
        if(category == "all"){
            filtredCat = true;
        }else {
            filtredCat = plant.category == category;
        }
        return filtredCat && searchedPlants;
    })

    return sortPlants(filtredPlantsArray);
}

function resetFilters() {
    searchInput.value = "";
    categoryFilter.value = "all";
    sortSelect.value = "none";
    showPlants(filtredPlants());
}

function applyKpis(){
    const refs = plants.filter((plant) => plant.quantity > 0).length;
    kpiRefs.textContent = refs

    const qty = plants.reduce((sum, p) => sum + p.quantity, 0);
    kpiQty.textContent = qty;

    const totalValue = plants.reduce((total ,plant) => total + plant.price * plant.quantity , 0)
    kpiValue.textContent = `${totalValue} DH`

    const criticalCount = plants.filter((p) => p.quantity <= 5).length;
    kpiCritical.textContent = criticalCount;
}

async function getCityParams(city){
    try{
        const respons = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json&countryCode=MA`);
        if (!respons.ok) throw new Error("bad request");
        let data = await respons.json();
        console.log(data.results);
        return data.results ;
    }catch(error){
        console.log(error.message);
    }
}

async function getMeteoData(latitude,longitude){
    try{
        const respons = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code,relative_humidity_2m`);
        if (!respons.ok) throw new Error("bad request");
        const data = await respons.json();
        console.log(data.current);
        return data.current;
    }catch(error){
        console.error(error)
    }
}

async function fillCitiesList(city) {
    let data =  await getCityParams(city);
    if(!data){
        return
    }
    list.innerHTML = "";
    data.forEach((city) => {
        const option = document.createElement("option");
        option.value = city.name;
        list.append(option);
    });
}

function showWeatherError(message) {
    weatherError.textContent = message;
    weatherError.hidden = false;
}

function getAdvice(temp, rain, wind) {
    if (rain > 0)   return "Risque de pluie : réduire l'arrosage extérieur.";
    if (temp >= 30) return "Forte chaleur : surveiller l'hydratation des plantes.";
    if (temp <= 5)  return "Risque de gel : protéger les plantes fragiles.";
    if (wind >= 30) return "Vent fort : abriter les jeunes plants.";
    return "Conditions idéales : arrosez tôt le matin.";
}

async function setMeteoData(city = "Youssoufia") {
    city = city.trim();
    if (city === "") {
        showWeatherError("Entrez une ville.");
        return;
    }

    weatherLoader.hidden = false;
    weatherResult.hidden = true;
    try {
        const cityDetails = await getCityParams(city);
        if (!cityDetails) {
            showWeatherError("Ville introuvable. Vérifiez l'orthographe.");
            return;
        }
        weatherError.hidden = true;
        weatherResult.hidden = false;
        const w = await getMeteoData(cityDetails[0].latitude, cityDetails[0].longitude);

        wxTemp.textContent = `${Math.round(w.temperature_2m)}°C`;
        wxDesc.textContent = cityDetails[0].name;
        wxWind.textContent = `${w.wind_speed_10m} km/h`;
        wxRain.textContent = `${w.precipitation} mm`;
        wxHum.textContent = `${w.relative_humidity_2m} %`;
        wxAdvice.textContent = getAdvice(w.temperature_2m, w.precipitation, w.wind_speed_10m);
    } catch (error) {
        console.error(error);
        showWeatherError("Impossible de récupérer la météo. Vérifiez votre connexion.");
    } finally {
        weatherLoader.hidden = true;     
    }
}

async function init(){
    if(localStorage.getItem("plants")){
        plants = JSON.parse(localStorage.getItem("plants"));
    }
    else {
        try {
            plants = await loadPlants();
            localStorage.setItem("plants", JSON.stringify(plants));
        } catch(error){
            console.log(error);
        }
    }

    await appendCatExpo();

    appendFilterCats()

    showPlants(filtredPlants());

    formInputsvalidate();
    
    form.addEventListener("submit" ,(event)=>{
        event.preventDefault();
        if(!validation()){
            return ;
        }
        if(plantEditId){
            editPlant(plantEditId);
        }
        else {
            addPlant(); 
        }
        localStorage.setItem("plants", JSON.stringify(plants));
        showPlants(filtredPlants()); 
    });

    plants_articles.addEventListener("click", (event)=>{
        const editBtn = event.target.closest("[data-edit]");
        if(!editBtn){
            return;
        }
        setEditValues(editBtn.dataset.edit);
        plantEditId = editBtn.dataset.edit;
    });

    plants_articles.addEventListener("click", (event)=>{
        const deleteBtn = event.target.closest("[data-delete]");
        if(!deleteBtn){
            return;
        }
        deletePlant(deleteBtn.dataset.delete);
        showPlants(filtredPlants());
    });

    searchInput.addEventListener("input", () => showPlants(filtredPlants()));
    categoryFilter.addEventListener("change", () => showPlants(filtredPlants()));
    sortSelect.addEventListener("change", () => showPlants(filtredPlants()));

    resetBtn.addEventListener("click", resetFilters);

    cityInput.addEventListener("input", ()=> {
        fillCitiesList(cityInput.value);
    })

    meteoSearch.addEventListener("click", ()=> {
        setMeteoData(cityInput.value);
    })

    setMeteoData();
}

init();