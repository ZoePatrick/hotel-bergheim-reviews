import { mockReviews } from '@/lib/mock-data';
import ReviewList from '@/components/ReviewList';

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Hotel Bergheim</h1>
              <p className="text-sm text-gray-500">Alle Bewertungen</p>
            </div>
            <nav className="flex space-x-4">
              <a href="/" className="text-gray-600 hover:text-gray-900">Dashboard</a>
              <a href="/reviews" className="text-blue-600 font-medium">Alle Bewertungen</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ReviewList reviews={mockReviews} />
      </main>
    </div>
  );
}
