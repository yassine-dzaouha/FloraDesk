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

export async function getMeteoData(latitude,longitude){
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
