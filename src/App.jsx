import { useState, useEffect } from 'react';
import PokemonCard from './components/PokemonCard';
import PokemonModal from './components/PokemonModal';
import { TYPE_COLORS } from './constants/typeColors';

export default function Pokedex() {
  const [pokemonList, setPokemonList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const LIMIT = 50;

  useEffect(() => {
    async function fetchPokemon() {
      try {
        setLoading(true);
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`
        );
        const data = await response.json();
        
        const pokemonData = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return await res.json();
          })
        );

        setPokemonList(prev => [...prev, ...pokemonData]);
        setHasMore(data.next !== null);
      } catch (error) {
        console.error('Error fetching Pokemon:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [offset]);

  useEffect(() => {
    let filtered = pokemonList;

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toString().includes(searchTerm)
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(p =>
        p.types.some(t => t.type.name === typeFilter)
      );
    }

    setFilteredList(filtered);
  }, [searchTerm, typeFilter, pokemonList]);

  function loadMore() {
    setOffset(prev => prev + LIMIT);
  }

  function openDetails(pokemon) {
    setSelectedPokemon(pokemon);
  }

  function closeDetails() {
    setSelectedPokemon(null);
  }

  const allTypes = ['all', ...Object.keys(TYPE_COLORS)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4 drop-shadow-2xl tracking-tight">
            Pokédex
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-medium">
            Discover and explore {pokemonList.length}+ Pokémon
          </p>
        </div>

        {/* Filters - Glassmorphism */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-6 mb-10">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="🔍 Search by name or number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
              />
            </div>
            <div className="md:w-56">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                {allTypes.map(type => (
                  <option key={type} value={type} className="bg-slate-800">
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Pokemon Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
          {filteredList.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onClick={() => openDetails(pokemon)}
            />
          ))}
        </div>

        {/* Load More */}
        {hasMore && !searchTerm && typeFilter === 'all' && (
          <div className="text-center">
            <button
              onClick={loadMore}
              disabled={loading}
              className="backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-600 hover:to-pink-600"
            >
              {loading ? '⏳ Loading...' : '✨ Load More Pokémon'}
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredList.length === 0 && !loading && (
          <div className="text-center backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-12">
            <div className="text-6xl mb-4">😢</div>
            <div className="text-white text-2xl font-semibold">No Pokémon found</div>
            <div className="text-slate-300 mt-2">Try a different search!</div>
          </div>
        )}

        {/* Details Modal */}
        {selectedPokemon && (
          <PokemonModal pokemon={selectedPokemon} onClose={closeDetails} />
        )}
      </div>
    </div>
  );
}