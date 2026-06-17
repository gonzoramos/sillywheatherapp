import axios from 'axios';
import type { Location } from '../types';

const GEOCODING_BASE = 'https://geocoding-api.open-meteo.com/v1/search';

interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
  timezone: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

export async function searchLocations(query: string): Promise<Location[]> {
  if (!query.trim()) return [];

  const { data } = await axios.get<GeocodingResponse>(GEOCODING_BASE, {
    params: { name: query, count: 8, language: 'en', format: 'json' },
  });

  if (!data.results) return [];

  return data.results.map((r) => ({
    id: r.id,
    name: r.name,
    latitude: r.latitude,
    longitude: r.longitude,
    country: r.country,
    admin1: r.admin1 ?? '',
    timezone: r.timezone,
  }));
}
