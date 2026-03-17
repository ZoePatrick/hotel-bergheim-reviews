'use client';

interface SentimentStats {
  total: number;
  positive: number;
  neutral: number;
  negative: number;
  positivePercent: number;
  neutralPercent: number;
  negativePercent: number;
}

export default function SentimentChart({ stats }: { stats: SentimentStats }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Stimmungsverteilung (letzte 30 Tage)</h2>
      
      {/* Donut Chart */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="20"
            />
            {/* Positive segment */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#22c55e"
              strokeWidth="20"
              strokeDasharray={`${stats.positivePercent * 2.51} 251`}
              strokeLinecap="round"
            />
            {/* Neutral segment */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#eab308"
              strokeWidth="20"
              strokeDasharray={`${stats.neutralPercent * 2.51} 251`}
              strokeDashoffset={-stats.positivePercent * 2.51}
              strokeLinecap="round"
            />
            {/* Negative segment */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#ef4444"
              strokeWidth="20"
              strokeDasharray={`${stats.negativePercent * 2.51} 251`}
              strokeDashoffset={-(stats.positivePercent + stats.neutralPercent) * 2.51}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-gray-500">Bewertungen</p>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
            <span className="text-sm text-gray-600">Positiv</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{stats.positive} ({stats.positivePercent}%)</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
            <span className="text-sm text-gray-600">Neutral</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{stats.neutral} ({stats.neutralPercent}%)</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
            <span className="text-sm text-gray-600">Negativ</span>
          </div>
          <span className="text-sm font-medium text-gray-900">{stats.negative} ({stats.negativePercent}%)</span>
        </div>
      </div>
    </div>
  );
}
