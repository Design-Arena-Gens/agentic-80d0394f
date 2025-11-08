import CharacterCard from "@/components/CharacterCard";
import charactersData from "@/data/characters.json";

export default function Home() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 pt-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
            دليل سكواد باسترز
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 drop-shadow-lg">
            دليلك الشامل للمبتدئين في عالم Squad Busters
          </p>
        </header>

        {/* Characters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {charactersData.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center py-8 text-white">
          <p className="text-sm opacity-80">
            جميع الحقوق محفوظة © 2024 | دليل سكواد باسترز للمبتدئين
          </p>
          <p className="text-xs opacity-60 mt-2">
            هذا الموقع غير رسمي ولا ينتمي لشركة Supercell
          </p>
        </footer>
      </div>
    </div>
  );
}
