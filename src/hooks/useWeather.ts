import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'your-openweather-key';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const useWeather = (lat: number = 18.5204, lon: number = 73.8567) => {
  return useQuery({
    queryKey: ['weather', lat, lon],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric'
        }
      });
      return response.data;
    },
    refetchInterval: 1000 * 60 * 30, // 30 minutes
  });
};

export const useForecast = (lat: number = 18.5204, lon: number = 73.8567) => {
  return useQuery({
    queryKey: ['forecast', lat, lon],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric'
        }
      });
      return response.data;
    },
    refetchInterval: 1000 * 60 * 30, // 30 minutes
  });
};
