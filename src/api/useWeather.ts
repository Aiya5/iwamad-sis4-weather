import { useQuery } from "@tanstack/react-query";
import { searchCity, getCurrentWeather } from "./weather";

export function useCityWeather(name: string) {
    return useQuery({
        queryKey: ["weather", name.toLowerCase()],
        queryFn: async () => {
            const city = await searchCity(name);
            const weather = await getCurrentWeather(
                city.latitude,
                city.longitude
            );
            return { city, weather };
        },
        staleTime: 1000 * 60 * 5,
        retry: (count, error) =>
            error.message !== "City not found" && count < 2,
    });
}
