import { TYPE_COLORS } from '../constants/typeColors';

export default function PokemonModal({ pokemon, onClose }) {
  const primaryType = pokemon.types[0].type.name;
  const bgColor = TYPE_COLORS[primaryType];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn" onClick={onClose}>
      <div
        className="backdrop-blur-2xl bg-white/95 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/30 transform animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div 
          className="relative p-8 rounded-t-3xl"
          style={{ 
            background: `linear-gradient(135deg, ${bgColor}60 0%, ${bgColor}30 100%)`
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 backdrop-blur-md bg-white/30 border border-white/40 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 hover:rotate-90 duration-300 text-white font-bold text-xl"
          >
            ✕
          </button>
          <div className="text-center">
            <div className="backdrop-blur-md bg-white/30 border border-white/40 inline-block rounded-full px-4 py-2 text-sm font-bold text-white shadow-lg mb-4">
              #{pokemon.id.toString().padStart(3, '0')}
            </div>
            <h2 className="text-5xl font-black text-white capitalize mb-6 drop-shadow-lg tracking-tight">
              {pokemon.name}
            </h2>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent blur-2xl"></div>
              <img
                src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
                className="w-64 h-64 mx-auto object-contain drop-shadow-2xl relative z-10"
              />
            </div>
            <div className="flex justify-center gap-3 mt-6">
              {pokemon.types.map((type) => (
                <span
                  key={type.type.name}
                  className="px-6 py-2.5 rounded-2xl text-sm font-bold text-white shadow-lg backdrop-blur-sm border border-white/30"
                  style={{ backgroundColor: TYPE_COLORS[type.type.name] }}
                >
                  {type.type.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="p-8 bg-gradient-to-b from-white/50 to-white/80">
          <h3 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
            <span>📊</span> Base Stats
          </h3>
          <div className="space-y-4">
            {pokemon.stats.map((stat) => (
              <div key={stat.stat.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-bold text-gray-700 capitalize">
                    {stat.stat.name.replace('-', ' ')}
                  </span>
                  <span className="text-sm font-black text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">
                    {stat.base_stat}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                  <div
                    className="h-3 rounded-full transition-all duration-1000 ease-out shadow-lg"
                    style={{
                      width: `${Math.min((stat.base_stat / 255) * 100, 100)}%`,
                      background: `linear-gradient(90deg, ${bgColor} 0%, ${bgColor}CC 100%)`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Physical Info */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/30 rounded-2xl p-6 text-center shadow-lg">
              <div className="text-4xl font-black text-gray-800">
                {pokemon.height / 10}m
              </div>
              <div className="text-sm text-gray-600 font-bold mt-2">📏 Height</div>
            </div>
            <div className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/30 rounded-2xl p-6 text-center shadow-lg">
              <div className="text-4xl font-black text-gray-800">
                {pokemon.weight / 10}kg
              </div>
              <div className="text-sm text-gray-600 font-bold mt-2">⚖️ Weight</div>
            </div>
          </div>

          {/* Abilities */}
          <div className="mt-8">
            <h3 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <span>⚡</span> Abilities
            </h3>
            <div className="flex flex-wrap gap-3">
              {pokemon.abilities.map((ability) => (
                <span
                  key={ability.ability.name}
                  className="px-5 py-3 backdrop-blur-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/30 rounded-2xl text-sm font-bold text-gray-800 capitalize shadow-lg"
                >
                  {ability.ability.name.replace('-', ' ')}
                  {ability.is_hidden && ' ✨'}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
