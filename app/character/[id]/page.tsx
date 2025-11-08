import Link from "next/link";
import charactersData from "@/data/characters.json";
import { notFound } from "next/navigation";
import CharacterImage from "@/components/CharacterImage";

interface CharacterPageProps {
  params: {
    id: string;
  };
}

export default function CharacterPage({ params }: CharacterPageProps) {
  const character = charactersData.find((c) => c.id === params.id);

  if (!character) {
    notFound();
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white hover:text-blue-300 transition-colors mb-8 text-lg"
        >
          <span>←</span>
          <span>العودة للرئيسية</span>
        </Link>

        {/* Character Header */}
        <div
          className={`rarity-${character.rarity} rounded-3xl p-8 md:p-12 border-4 shadow-2xl mb-8`}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Character Image */}
            <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
              <CharacterImage
                src={character.image}
                alt={character.nameAr}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

            {/* Character Info */}
            <div className="flex-1 text-center md:text-right">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-3">
                {character.nameAr}
              </h1>
              <p className="text-2xl text-gray-600 mb-4">{character.name}</p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-end mb-4">
                <span className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-lg font-semibold">
                  {character.roleAr}
                </span>
                <span
                  className={`inline-block px-6 py-2 rounded-full text-base font-bold uppercase ${
                    character.rarity === "common"
                      ? "bg-gray-600 text-white"
                      : character.rarity === "rare"
                      ? "bg-blue-600 text-white"
                      : "bg-purple-600 text-white"
                  }`}
                >
                  {character.rarity === "common"
                    ? "عادي"
                    : character.rarity === "rare"
                    ? "نادر"
                    : "أسطوري"}
                </span>
              </div>

              {/* Stats */}
              <div className="bg-white/50 rounded-xl p-4 inline-block">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  الإحصائيات:
                </h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="block text-gray-600">الصحة</span>
                    <span className="font-bold text-gray-800">
                      {character.stats.health}
                    </span>
                  </div>
                  <div>
                    <span className="block text-gray-600">الضرر</span>
                    <span className="font-bold text-gray-800">
                      {character.stats.damage}
                    </span>
                  </div>
                  <div>
                    <span className="block text-gray-600">السرعة</span>
                    <span className="font-bold text-gray-800">
                      {character.stats.speed}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white/90 rounded-3xl p-8 md:p-10 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-4 border-purple-600 pb-2 inline-block">
            نبذة عن الشخصية
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-4">
            {character.descriptionAr}
          </p>
          <p className="text-lg text-gray-600 leading-relaxed italic">
            {character.description}
          </p>
        </div>

        {/* Skills Section */}
        <div className="bg-white/90 rounded-3xl p-8 md:p-10 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-purple-600 pb-2 inline-block">
            المهارات
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {character.skills.map((skill, index) => (
              <div
                key={index}
                className="skill-card bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl p-6 border-2 border-purple-300 shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {skill.nameAr}
                </h3>
                <p className="text-base text-gray-600 mb-2">{skill.name}</p>
                <p className="text-lg text-gray-700 leading-relaxed mb-2">
                  {skill.descriptionAr}
                </p>
                <p className="text-sm text-gray-600 italic">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-yellow-400/90 to-orange-400/90 rounded-3xl p-8 md:p-10 shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            💡 نصائح للعب
          </h2>
          <ul className="space-y-3 text-lg text-gray-800">
            <li className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <span>
                استخدم {character.nameAr} في الأدوار التي تناسب صفاته كـ
                {character.roleAr}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <span>
                احرص على الاستفادة من مهاراته الخاصة في الوقت المناسب للحصول
                على أفضل النتائج
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <span>
                اجمع {character.nameAr} مع شخصيات أخرى تكمل نقاط ضعفه وتعزز
                نقاط قوته
              </span>
            </li>
          </ul>
        </div>

        {/* Back to Home Button */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105"
          >
            العودة لصفحة الشخصيات
          </Link>
        </div>
      </div>
    </div>
  );
}

// Generate static paths for all characters
export async function generateStaticParams() {
  return charactersData.map((character) => ({
    id: character.id,
  }));
}
