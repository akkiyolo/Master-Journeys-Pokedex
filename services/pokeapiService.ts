
import type { Pokemon, PokemonListItem } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2/';
const detailCache = new Map<string, Pokemon>();

interface PokemonListResponse {
  results: PokemonListItem[];
}

export const getPokemonList = async (limit: number = 898): Promise<PokemonListItem[]> => {
  const response = await fetch(`${BASE_URL}pokemon?limit=${limit}&offset=0`);
  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon list');
  }
  const data: PokemonListResponse = await response.json();
  return data.results;
};

export const getPokemonDetails = async (url: string): Promise<Pokemon> => {
  if (detailCache.has(url)) {
    return detailCache.get(url)!;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokémon details from ${url}`);
  }
  const data: Pokemon = await response.json();
  detailCache.set(url, data);
  return data;
};
