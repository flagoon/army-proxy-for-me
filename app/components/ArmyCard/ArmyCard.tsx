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
}

interface ArmyCardProps {
  army: Army;
}

// TODO: handle onError, remove description, handle images being black
export default function ArmyCard({ army }: ArmyCardProps) {
  const imageUrl = army.coverImagePath || army.bannerImagePath;

  return (
    <div className="card hover:shadow-lg transition-shadow duration-300 group">
      {/* Image Section */}
      {imageUrl && (
        <div className="relative h-48 overflow-hidden rounded-t-lg flex items-center justify-center">
          <img
            src={imageUrl}
            alt={army.name}
            className="h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
          {army.official && (
            <div className="absolute top-2 right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
              Official
            </div>
          )}
        </div>
      )}

      {/* Content Section */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {army.name}
        </h3>

        {/* Faction Info */}
        {army.factionName && (
          <div className="mb-2">
            <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
              {army.factionName}
            </span>
            {army.factionRelation && (
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                - {army.factionRelation}
              </span>
            )}
          </div>
        )}

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
          {army.background}
        </p>

        {/* Version */}
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Version: {army.versionString}
          </span>
        </div>
      </div>
    </div>
  );
}
