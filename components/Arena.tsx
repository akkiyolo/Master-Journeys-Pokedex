
import React, { useState, useEffect } from 'react';
import type { Pokemon } from '../types';
import { generateBattleNarrative } from '../services/geminiService';
import Loader from './Loader';

interface ArenaProps {
  slots: (Pokemon | null)[];
  onReset: () => void;
}

interface BattleResult {
  winner: Pokemon | null;
  narrative: string;
}

const ArenaPokemonSlot: React.FC<{ pokemon: Pokemon | null }> = ({ pokemon }) => {
  const mainImage = pokemon?.sprites.other['official-artwork'].front_default || pokemon?.sprites.front_default;
  return (
    <div className="w-48 h-56 bg-slate-800/50 rounded-lg flex flex-col items-center justify-center p-2 border-2 border-dashed border-slate-700">
      {pokemon ? (
        <>
          <img src={mainImage ?? ''} alt={pokemon.name} className="h-32 object-contain"/>
          <p className="capitalize font-bold mt-2 text-center">{pokemon.name}</p>
        </>
      ) : (
        <p className="text-slate-500 text-center">Select a Pokémon from the list</p>
      )}
    </div>
  );
};

const Arena: React.FC<ArenaProps> = ({ slots, onReset }) => {
  const [pokemon1, pokemon2] = slots;
  const [isBattling, setIsBattling] = useState(false);
  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);

  useEffect(() => {
    if (slots.every(slot => slot === null)) {
      setBattleResult(null);
    }
  }, [slots]);

  const handleBattle = async () => {
    if (!pokemon1 || !pokemon2) return;
    
    setIsBattling(true);
    setBattleResult(null);

    const stats1 = pokemon1.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    const stats2 = pokemon2.stats.reduce((sum, stat) => sum + stat.base_stat, 0);

    const winner = stats1 >= stats2 ? pokemon1 : pokemon2;

    try {
      const narrative = await generateBattleNarrative(pokemon1, pokemon2, winner.name);
      setBattleResult({ winner, narrative });
    } catch (error) {
      console.error(error);
      setBattleResult({ winner, narrative: 'An unexpected error occurred during the battle simulation.' });
    } finally {
      setIsBattling(false);
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 mb-8 border border-slate-700 shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-6 text-amber-400">Battle Arena</h2>
      <div className="flex flex-col md:flex-row items-center justify-around gap-4">
        <ArenaPokemonSlot pokemon={pokemon1} />
        <div className="flex flex-col items-center gap-4 my-4 md:my-0">
            <span className="text-4xl font-black text-slate-600">VS</span>
            <button
                onClick={handleBattle}
                disabled={!pokemon1 || !pokemon2 || isBattling}
                className="bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-500 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
                {isBattling ? 'Battling...' : 'Battle!'}
            </button>
            <button
                onClick={() => { onReset(); setBattleResult(null); }}
                className="bg-slate-600 text-white font-bold py-2 px-6 rounded-full hover:bg-slate-500 transition-colors"
            >
                Reset
            </button>
        </div>
        <ArenaPokemonSlot pokemon={pokemon2} />
      </div>
      {(isBattling || battleResult) && (
        <div className="mt-6 p-4 bg-slate-900 rounded-lg min-h-[100px] flex items-center justify-center">
            {isBattling ? (
                <Loader />
            ) : battleResult ? (
                <div className="text-center">
                    <h3 className="text-xl font-bold text-green-400 mb-2">
                        Winner: <span className="capitalize">{battleResult.winner?.name}</span>
                    </h3>
                    <p className="text-slate-300 italic">{battleResult.narrative}</p>
                </div>
            ) : null}
        </div>
      )}
    </div>
  );
};

export default Arena;
