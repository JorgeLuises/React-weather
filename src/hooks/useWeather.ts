import axios from "axios";
import type { SearchType } from "../types"
import { object, string, number, parse } from "valibot";
import type { InferOutput } from "valibot";
import { useState, useMemo } from "react";

const weatherSchema = object({
    name: string(),
    main: object({
        temp: number(),
        temp_max: number(),
        temp_min: number(),
    })
})

const initialState = {
    name: '',
    main: {
        temp: 0,
        temp_max: 0,
        temp_min: 0
    }
}

export type Weather = InferOutput<typeof weatherSchema>

export default function useWeather() {

    const [weather, setWeather] = useState<Weather>(initialState);
    const [loading, setLoading] = useState(false);
    const [notFound, setNotFound] = useState(false);

    const fetchWeather = async (serach: SearchType) => {
        const appId = import.meta.env.VITE_API_KEY
        setLoading(true);
        setWeather(initialState);
        setNotFound(false);

        try {
            const apiUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${serach.city},${serach.country}&appid=${appId}`;
            const { data } = await axios(apiUrl);

            if(!data[0]) {
                setNotFound(true);
                return
            }

            const lat = data[0].lat;
            const lon = data[0].lon;

            const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appId}`;
            const { data: weatherData } = await axios(weatherUrl);
            const result = parse(weatherSchema, weatherData);

            if (result) {
                setWeather(result)
            } else {
                console.error("No existe la respuesta")
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const hasData = useMemo(() => weather.name, [weather])

    return {
        weather,
        fetchWeather,
        hasData,
        loading,
        notFound
    }
}