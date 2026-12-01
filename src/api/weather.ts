export type City = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
};

export type CurrentWeather = {
    temperature: number;
    humidity: number;
    weatherCode: number;
};

export async function searchCity(name: string): Promise<City> {
    const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`
    );

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }

    return {
        id: data.results[0].id,
        name: data.results[0].name,
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude
    };
}

export async function getCurrentWeather(
    lat: number,
    lon: number
): Promise<CurrentWeather> {
    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code`
    );

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    return {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        weatherCode: data.current.weather_code
    };
}
