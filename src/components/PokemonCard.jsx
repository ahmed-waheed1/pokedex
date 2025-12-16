import { TYPE_COLORS } from '../constants/typeColors';

export default function PokemonCard({ pokemon, onClick }) {
  const primaryType = pokemon.types[0].type.name;
  const bgColor = TYPE_COLORS[primaryType];

  return (
    <div
      onClick={onClick}
      className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      <div
        className="p-6 relative transition-all duration-300 group-hover:scale-105"
        style={{ 
          background: `linear-gradient(135deg, ${bgColor}30 0%, ${bgColor}10 100%)`
        }}
      >
        <div className="absolute top-3 right-3 backdrop-blur-md bg-white/30 border border-white/40 rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg">
          #{pokemon.id.toString().padStart(3, '0')}
        </div>
        <img
          src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
          alt={pokemon.name}
          className="w-full h-32 object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="p-4 bg-gradient-to-b from-transparent to-black/20">
        <h3 className="text-lg font-bold text-white capitalize mb-3 tracking-wide">
          {pokemon.name}
        </h3>
        <div className="flex flex-wrap gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type.type.name}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-md backdrop-blur-sm"
              style={{ backgroundColor: TYPE_COLORS[type.type.name] + 'DD' }}
            >
              {type.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
