import { GoogleGenAI } from "@google/genai";
import type { Pokemon } from "../types";

// The API key is sourced from process.env.API_KEY as per the execution environment's requirements.
const apiKey = process.env.API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

if (!ai) {
  console.warn("Gemini API key not found. Battle narrative generation will be disabled. Make sure to set the API_KEY environment variable.");
}

const getStatsString = (pokemon: Pokemon) => {
  return pokemon.stats.map(s => `${s.stat.name}: ${s.base_stat}`).join(', ');
}

export const generateBattleNarrative = async (pokemon1: Pokemon, pokemon2: Pokemon, winnerName: string): Promise<string> => {
  if (!ai) {
    return `The battle was fierce! In the end, ${winnerName} emerged victorious! (AI narrative generation is disabled. Set API_KEY to enable it.)`;
  }

  const model = 'gemini-2.5-flash';
  
  const prompt = `
    Create a short, exciting, and family-friendly battle narrative for a Pokémon battle between two Pokémon. 
    The narrative should be about 3-4 sentences long.

    Pokémon 1: ${pokemon1.name} (Type: ${pokemon1.types.map(t => t.type.name).join('/')}, Stats: ${getStatsString(pokemon1)})
    Pokémon 2: ${pokemon2.name} (Type: ${pokemon2.types.map(t => t.type.name).join('/')}, Stats: ${getStatsString(pokemon2)})

    The winner of the battle is: ${winnerName}.

    Describe the climax of the battle and how the winner secured their victory. Be creative and capture the spirit of a Pokémon battle.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating battle narrative:", error);
    return `An error occurred while generating the battle story. But the battle was epic, and ${winnerName} was the clear winner!`;
  }
};