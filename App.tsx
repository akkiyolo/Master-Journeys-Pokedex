
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Pokemon, PokemonListItem } from './types';
import { getPokemonList, getPokemonDetails } from './services/pokeapiService';
import Header from './components/Header';
import PokemonCard from './components/PokemonCard';
import PokemonDetailModal from './components/PokemonDetailModal';
import Arena from './components/Arena';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [pokemonDetailsCache, setPokemonDetailsCache] = useState<Record<string, Pokemon>>({});
  const [filteredPokemon, setFilteredPokemon] = useState<PokemonListItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [arenaSlots, setArenaSlots] = useState<(Pokemon | null)[]>([null, null]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setIsLoading(true);
        const pokemonList = await getPokemonList();
        setAllPokemon(pokemonList);
        setFilteredPokemon(pokemonList);
        setError(null);
      } catch (err) {
        setError('Failed to fetch Pokémon data. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPokemon();
  }, []);

  useEffect(() => {
    const lowercasedFilter = searchTerm.toLowerCase();
    const filtered = allPokemon.filter(pokemon =>
      pokemon.name.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredPokemon(filtered);
  }, [searchTerm, allPokemon]);

  const fetchAndCachePokemonDetails = useCallback(async (pokemonItem: PokemonListItem): Promise<Pokemon> => {
    if (pokemonDetailsCache[pokemonItem.name]) {
      return pokemonDetailsCache[pokemonItem.name];
    }
    const details = await getPokemonDetails(pokemonItem.url);
    setPokemonDetailsCache(prev => ({ ...prev, [pokemonItem.name]: details }));
    return details;
  }, [pokemonDetailsCache]);

  const handleCardClick = useCallback(async (pokemonItem: PokemonListItem) => {
    const details = await fetchAndCachePokemonDetails(pokemonItem);
    setSelectedPokemon(details);
  }, [fetchAndCachePokemonDetails]);

  const handleAddToArena = useCallback(async (pokemonItem: PokemonListItem) => {
    if (arenaSlots[0] && arenaSlots[1]) return;
    if (arenaSlots.some(p => p?.name === pokemonItem.name)) return;

    const details = await fetchAndCachePokemonDetails(pokemonItem);
    setArenaSlots(prevSlots => {
      const newSlots = [...prevSlots];
      const emptySlotIndex = newSlots.findIndex(slot => slot === null);
      if (emptySlotIndex !== -1) {
        newSlots[emptySlotIndex] = details;
      }
      return newSlots;
    });
  }, [arenaSlots, fetchAndCachePokemonDetails]);

  const handleCloseModal = () => {
    setSelectedPokemon(null);
  };
  
  const handleResetArena = () => {
    setArenaSlots([null, null]);
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Arena 
          slots={arenaSlots} 
          onReset={handleResetArena}
        />
        <div className="my-8">
          <input
            type="text"
            placeholder="Search Pokémon..."
            className="w-full max-w-md mx-auto block bg-slate-800 border border-slate-700 rounded-full py-3 px-6 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading ? (
          <Loader />
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {filteredPokemon.map(pokemon => (
              <PokemonCard
                key={pokemon.name}
                pokemon={pokemon}
                onCardClick={handleCardClick}
                onAddToArena={handleAddToArena}
                isArenaFull={!!(arenaSlots[0] && arenaSlots[1])}
                isInArena={arenaSlots.some(p => p?.name === pokemon.name)}
              />
            ))}
          </div>
        )}
      </main>

      {selectedPokemon && (
        <PokemonDetailModal
          pokemon={selectedPokemon}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default App;
