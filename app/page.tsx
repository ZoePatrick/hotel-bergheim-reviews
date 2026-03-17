import { mockReviews, getSentimentStats, getThemeStats, getUnansweredReviews, getAlerts } from '@/lib/mock-data';
import SentimentChart from '@/components/SentimentChart';
import ThemeRanking from '@/components/ThemeRanking';
import UnansweredReviews from '@/components/UnansweredReviews';
import AlertCards from '@/components/AlertCards';

export default function Dashboard() {
  const sentimentStats = getSentimentStats(mockReviews);
  const themeStats = getThemeStats(mockReviews);
  const unansweredReviews = getUnansweredReviews(mockReviews);
  const alerts = getAlerts(mockReviews);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Hotel Bergheim</h1>
              <p className="text-sm text-gray-500">Review Management System</p>
            </div>
            <nav className="flex space-x-4">
              <a href="/" className="text-blue-600 font-medium">Dashboard</a>
              <a href="/reviews" className="text-gray-600 hover:text-gray-900">Alle Bewertungen</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-500">Gesamtbewertungen</p>
            <p className="text-3xl font-bold text-gray-900">{sentimentStats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-500">Unbeantwortet</p>
            <p className="text-3xl font-bold text-orange-600">{unansweredReviews.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-500">Ø Bewertung</p>
            <p className="text-3xl font-bold text-blue-600">
              {(mockReviews.reduce((acc, r) => acc + r.rating, 0) / mockReviews.length).toFixed(1)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-medium text-gray-500">Positive Stimmung</p>
            <p className="text-3xl font-bold text-green-600">{sentimentStats.positivePercent}%</p>
          </div>
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="mb-8">
            <AlertCards alerts={alerts} />
          </div>
        )}

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <SentimentChart stats={sentimentStats} />
          <ThemeRanking themes={themeStats} />
        </div>

        {/* Unanswered Reviews */}
        <UnansweredReviews reviews={unansweredReviews} />
      </main>
    </div>
  );
}
