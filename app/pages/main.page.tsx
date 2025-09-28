import ArmyCard from "~/components/ArmyCard/ArmyCard";
import armiesData from "~/data/main-armies-list.json";

interface Army {
  uid: string;
  name: string;
  background: string;
  coverImagePath: string | null;
  bannerImagePath: string | null;
  factionName: string | null;
  factionRelation: string | null;
  official: boolean;
  versionString: string;
  enabledGameSystems: number[];
}

export default function MainPage() {
  const armies: Army[] = armiesData as Army[];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header Section */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Army Collection
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Explore the vast collection of armies from across the galaxy. Each
              faction brings unique strategies, technologies, and lore to the
              battlefield.
            </p>
            <div className="mt-4 flex justify-center items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center">
                <div className="w-3 h-3 bg-primary-600 rounded-full mr-2"></div>
                {armies.filter((army) => army.official).length} Official Armies
              </span>
              <span className="flex items-center">
                <div className="w-3 h-3 bg-secondary-400 rounded-full mr-2"></div>
                {armies.filter((army) => !army.official).length} Custom Armies
              </span>
              <span className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                {armies.length} Total Armies
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Armies Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {armies.map((army) => (
            <ArmyCard key={army.uid} army={army} />
          ))}
        </div>
      </div>

      {/* Footer Stats */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              Last updated: {new Date().toLocaleDateString()} | Total factions:{" "}
              {
                new Set(armies.map((army) => army.factionName).filter(Boolean))
                  .size
              }{" "}
              | Game systems supported:{" "}
              {new Set(armies.flatMap((army) => army.enabledGameSystems)).size}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
