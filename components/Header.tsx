
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-lg sticky top-0 z-40 py-4 border-b border-slate-800">
      <div className="container mx-auto px-4 flex justify-center items-center">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball" className="w-8 h-8 mr-3"/>
        <h1 className="text-2xl md:text-3xl font-bold text-center tracking-tight text-cyan-400">
          Master Journeys Pokédex
        </h1>
      </div>
    </header>
  );
};

export default Header;
