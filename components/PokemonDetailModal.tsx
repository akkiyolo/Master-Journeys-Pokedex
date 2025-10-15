
import React from 'react';
import type { Pokemon } from '../types';
import { POKEMON_TYPE_COLORS, POKEMON_STAT_ABBREVIATIONS } from '../constants';
// FIX: Import Recharts components from the 'recharts' package instead of accessing them from the window object. This resolves the TypeScript error.
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PokemonDetailModalProps {
  pokemon: Pokemon;
  onClose: () => void;
}

const StatChart = ({ stats }: { stats: Pokemon['stats'] }) => {
    const data = stats.map(stat => ({
        name: POKEMON_STAT_ABBREVIATIONS[stat.stat.name] || stat.stat.name,
        value: stat.base_stat
    })).reverse();

    return (
        <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8' }} />
                    <Tooltip
                        cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                        contentStyle={{
                            background: '#1e293b',
                            border: '1px solid #334155',
                            borderRadius: '0.5rem',
                        }}
                    />
                    <Bar dataKey="value" barSize={20} radius={[0, 10, 10, 0]}>
                        {/* FIX: Replaced incorrect div with Recharts <Cell> component to apply dynamic colors to each bar in the chart. */}
                        {data.map((entry, index) => {
                           const color = entry.value > 100 ? '#f59e0b' : entry.value > 75 ? '#22c55e' : '#38bdf8';
                           return <Cell key={`cell-${index}`} fill={color} />;
                        })}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
// FIX: Removed unused 'getPath' and 'TriangleBar' components.

const PokemonDetailModal: React.FC<PokemonDetailModalProps> = ({ pokemon, onClose }) => {
  const mainImage = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-xl w-full max-w-4xl max-h-[90vh] grid grid-cols-1 md:grid-cols-2 gap-6 p-6 relative overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="flex flex-col items-center justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 relative">
                <div className={`absolute inset-0 rounded-full blur-2xl opacity-40 ${POKEMON_TYPE_COLORS[pokemon.types[0].type.name]?.split(' ')[0] || 'bg-gray-500'}`}></div>
                {mainImage && <img src={mainImage} alt={pokemon.name} className="w-full h-full object-contain relative z-10" />}
            </div>
          <h2 className="text-4xl font-bold capitalize mt-4">{pokemon.name}</h2>
          <p className="text-slate-400 text-lg">#{String(pokemon.id).padStart(3, '0')}</p>
          <div className="flex gap-2 mt-4">
            {pokemon.types.map(({ type }) => (
              <span key={type.name} className={`px-4 py-1 rounded-full text-sm font-semibold ${POKEMON_TYPE_COLORS[type.name] || 'bg-gray-200 text-black'}`}>
                {type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">Stats</h3>
            <StatChart stats={pokemon.stats} />
            <div className="grid grid-cols-2 gap-4 mt-6 text-center">
                <div>
                    <p className="text-slate-400 text-sm">Height</p>
                    <p className="font-bold text-xl">{pokemon.height / 10} m</p>
                </div>
                <div>
                    <p className="text-slate-400 text-sm">Weight</p>
                    <p className="font-bold text-xl">{pokemon.weight / 10} kg</p>
                </div>
                <div className="col-span-2">
                    <p className="text-slate-400 text-sm">Abilities</p>
                    <p className="font-bold text-lg capitalize">{pokemon.abilities.map(a => a.ability.name.replace('-', ' ')).join(', ')}</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetailModal;
