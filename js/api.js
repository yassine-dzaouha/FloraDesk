export async function getCityParams(city){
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

