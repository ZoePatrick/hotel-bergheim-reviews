'use client';

interface ThemeStat {
  theme: string;
  count: number;
  avgRating: number;
}

const themeLabels: Record<string, string> = {
  'Zimmer': 'Zimmer',
  'Frühstück': 'Frühstück',
  'Personal': 'Personal',
  'Sauberkeit': 'Sauberkeit',
  'Lage': 'Lage',
  'Preis': 'Preis-Leistung',
  'Parkplatz': 'Parkplatz',
  'Sonstiges': 'Sonstiges'
};

export default function ThemeRanking({ themes }: { themes: ThemeStat[] }) {
  const maxCount = Math.max(...themes.map(t => t.count));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Themen-Ranking</h2>
      
      <div className="space-y-4">
        {themes.map((theme) => (
          <div key={theme.theme} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700">{themeLabels[theme.theme] || theme.theme}</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">{theme.count}x erwähnt</span>
                <span className={`font-medium ${
                  theme.avgRating >= 4 ? 'text-green-600' : 
                  theme.avgRating >= 3 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  Ø {theme.avgRating.toFixed(1)}
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  theme.avgRating >= 4 ? 'bg-green-500' : 
                  theme.avgRating >= 3 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${(theme.count / maxCount) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
