
import React, { useState, useEffect } from 'react';
import type { PokemonListItem } from '../types';
import { POKEMON_TYPE_COLORS } from '../constants';

interface PokemonCardProps {
  pokemon: PokemonListItem;
  onCardClick: (pokemon: PokemonListItem) => void;
  onAddToArena: (pokemon: PokemonListItem) => void;
  isArenaFull: boolean;
  isInArena: boolean;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onCardClick, onAddToArena, isArenaFull, isInArena }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [pokemonId, setPokemonId] = useState<string>('');

  useEffect(() => {
    const id = pokemon.url.split('/')[6];
    setPokemonId(id);
    setImageUrl(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`);
  }, [pokemon.url]);

  const handleImageError = () => {
    setImageUrl(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`);
  }

  return (
    <div className="group relative bg-slate-800 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/30">
        <div className="absolute top-2 right-2 bg-slate-900/50 rounded-full px-2 py-1 text-xs font-bold text-slate-300 z-10">
          #{pokemonId.padStart(3, '0')}
        </div>
        <div 
          className="aspect-square flex items-center justify-center p-4 cursor-pointer"
          onClick={() => onCardClick(pokemon)}
        >
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={pokemon.name} 
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              onError={handleImageError}
              loading="lazy"
            />
          ) : (
             <div className="w-full h-full bg-slate-700 animate-pulse rounded-lg"></div>
          )}
        </div>
        <div className="p-3 bg-slate-800/50">
          <h3 className="capitalize text-center font-semibold text-white truncate">{pokemon.name}</h3>
        </div>
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="text-center">
            <button
                onClick={() => onCardClick(pokemon)}
                className="block w-32 bg-cyan-500 text-white font-bold py-2 px-4 rounded-full text-sm mb-2 hover:bg-cyan-400 transition-colors"
            >
                Details
            </button>
            <button
                onClick={() => onAddToArena(pokemon)}
                disabled={isArenaFull || isInArena}
                className="block w-32 bg-amber-500 text-white font-bold py-2 px-4 rounded-full text-sm disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-amber-400 transition-colors"
            >
                {isInArena ? 'In Arena' : 'To Arena'}
            </button>
          </div>
        </div>
    </div>
  );
};

export default PokemonCard;
